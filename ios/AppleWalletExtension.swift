//
//  AppleWalletExtension.swift
//  DWP
//
//  Created by Ahmed Wahdan on 27/06/2024.
//

import Security
import PassKit

class AppleWalletExtension: NSObject {
  static let shared = AppleWalletExtension()

  func storePasses(paymentPasses: [String], remotePasses: [String]) {
    
    let paymentPassesData = paymentPasses.joined(separator: ",").data(using: .utf8)!
    let remotePassesData = remotePasses.joined(separator: ",").data(using: .utf8)!
    
    saveToKeychain(key: "paymentPasses", data: paymentPassesData)
    saveToKeychain(key: "remotePasses", data: remotePassesData)
  }

  func saveToKeychain(key: String, data: Data) {
    guard let environment = currentEnvironment() else {
      return
    }
      let query: [String: Any] = [
          kSecClass as String: kSecClassGenericPassword,
          kSecAttrAccount as String: key,
          kSecValueData as String: data,
          kSecAttrAccessGroup as String: environment.accessGroup
      ]
      
      SecItemDelete(query as CFDictionary) // Delete existing item
      SecItemAdd(query as CFDictionary, nil) // Add new item
  }
  
}
