//
//  IntentHandler+Extensions.swift
//  WalletExtension
//
//  Created by Ahmed Wahdan on 23/06/2024.
//

import PassKit

extension IntentHandler {
  func createPassEntry(for card: Card) -> PKIssuerProvisioningExtensionPassEntry? {
    let art = getCardArt(for: card.productCode)
    guard let config = PKAddPaymentPassRequestConfiguration(encryptionScheme: .RSA_V2) else { return nil }
    config.cardholderName = card.name
    config.primaryAccountSuffix = card.suffix
    config.primaryAccountIdentifier = card.vPan
    
    return PKIssuerProvisioningExtensionPaymentPassEntry(
      identifier: card.vPan,
      title: card.name,
      art: art,
      addRequestConfiguration: config
    )
  }
  
  func getCardArt(for productCode: String) -> CGImage {
    switch productCode {
    case "0003":
      return UIImage(named: "MadaCard")!.cgImage!
    case "0005":
      return UIImage(named: "visaAlahliRevamp")!.cgImage!
    case "0004":
      return UIImage(named: "visaSignatureRevamp")!.cgImage!
    case "0001":
      return UIImage(named: "visaPlatinumRevamp")!.cgImage!
    default:
      return UIImage(named: "VisaMadaMaster")!.cgImage!
    }
  }
  
  func getNetworkName(for identifier: String) -> String {
    let card = cards.first { $0.vPan == identifier }
    return card?.productCode == "0003" ? "VisaMadaCo" : "Visa"
  }
  
  func createPaymentPassRequest(from body: ProvisioningResponse.Body) -> PKAddPaymentPassRequest {
    let request = PKAddPaymentPassRequest()
    request.activationData = Data(base64Encoded: body.activationCode, options: [])
    request.encryptedPassData = Data(base64Encoded: body.encryptedPassData, options: [])
    if !body.wrappedKey.isEmpty {
      request.wrappedKey = Data(base64Encoded: body.wrappedKey, options: [])
    }
    if !body.ephemeralPublicKey.isEmpty {
      request.ephemeralPublicKey = Data(base64Encoded: body.ephemeralPublicKey, options: [])
    }
    return request
  }
  
  func getPrimaryAccountIdentifier(_ suffix: String) -> String {
    let passLibrary = PKPassLibrary()
    let passes = passLibrary.passes(of: .payment)
    let desiredPass = passes.first { $0.paymentPass?.primaryAccountNumberSuffix == suffix }
    return desiredPass?.paymentPass?.primaryAccountIdentifier ?? ""
  }
  
  func getCards() -> String? {
    let service = "WalletCards"
    guard let environment = currentEnvironment() else {
      print("Error: Unable to determine environment")
      return nil
    }
    
    guard let data = getGenericPassword(forService: service, accessGroup: environment.accessGroup),
          let cardsString = String(data: data, encoding: .utf8) else {
      print("Error retrieving or converting cards data from Keychain")
      return nil
    }
    
    return cardsString
  }
  
  func getGenericPassword(forService service: String, accessGroup: String?) -> Data? {
    var query: [String: Any] = [
      kSecClass as String: kSecClassGenericPassword,
      kSecAttrService as String: service,
      kSecMatchLimit as String: kSecMatchLimitOne,
      kSecReturnData as String: true
    ]
    
    if let accessGroup = accessGroup {
      query[kSecAttrAccessGroup as String] = accessGroup
    }
    
    var result: AnyObject?
    let status = SecItemCopyMatching(query as CFDictionary, &result)
    guard status == errSecSuccess, let data = result as? Data else {
      print("Error retrieving data from Keychain. Status: \(status)")
      return nil
    }
    
    return data
  }
}
