//
//  CardParser.swift
//  WalletExtension
//
//  Created by Ahmed Wahdan on 04/06/2024.
//

import Foundation
import PassKit

struct Card {
  let name: String
  let vPan: String
  let suffix: String
  let productCode: String
}

class CardParser {
  static func parseCards(from jsonString: String) -> [Card]? {
    guard let jsonData = jsonString.data(using: .utf8) else {
      print("Error converting cards string to data")
      return nil
    }
    
    do {
      if let cardDictionaries = try JSONSerialization.jsonObject(with: jsonData, options: []) as? [[String: Any]] {
        var cards: [Card] = []
        for cardDict in cardDictionaries {
          if let name = cardDict["name"] as? String,
             let vPan = cardDict["vPan"] as? String,
             let suffix = cardDict["suffix"] as? String,
             let productCode = cardDict["productCode"] as? String {
            let card = Card(name: name, vPan: vPan, suffix: suffix, productCode: productCode)
            if !checkIfCardAdded(card.suffix) {
              cards.append(card)
            } else {
              print("Card with suffix \(card.suffix) already in Wallet.")
            }
          }
        }
        return cards
      } else {
        print("Error decoding JSON data")
        return nil
      }
    } catch {
      print("Error decoding JSON data: \(error.localizedDescription)")
      return nil
    }
  }
}

func fetchStoredPasses() -> (paymentPasses: [String], remotePasses: [String]) {
  let paymentPassesData = retrieveFromKeychain(key: "paymentPasses")
  let remotePassesData = retrieveFromKeychain(key: "remotePasses")
  
  let paymentPasses = String(data: paymentPassesData ?? Data(), encoding: .utf8)?.components(separatedBy: ",") ?? []
  let remotePasses = String(data: remotePassesData ?? Data(), encoding: .utf8)?.components(separatedBy: ",") ?? []
  
  return (paymentPasses, remotePasses)
}

func retrieveFromKeychain(key: String) -> Data? {
  guard let environment = currentEnvironment() else {
    print("Error: Unable to determine environment")
    return nil
  }
  let query: [String: Any] = [
    kSecClass as String: kSecClassGenericPassword,
    kSecAttrAccount as String: key,
    kSecAttrAccessGroup as String: environment.accessGroup,
    kSecReturnData as String: kCFBooleanTrue!,
    kSecMatchLimit as String: kSecMatchLimitOne
  ]
  
  var dataTypeRef: AnyObject? = nil
  let status: OSStatus = SecItemCopyMatching(query as CFDictionary, &dataTypeRef)
  
  if status == errSecSuccess {
    return dataTypeRef as? Data
  } else {
    return nil
  }
}

func checkIfCardAdded(_ cardSuffix: String) -> Bool {
  let passes = fetchStoredPasses()
  
  for pass in passes.remotePasses {
    if pass.hasSuffix(cardSuffix) {
      return true
    }
  }
  
  for pass in passes.paymentPasses {
    if pass.hasSuffix(cardSuffix) {
      return true
    }
  }
  
  return false
}


