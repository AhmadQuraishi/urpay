//
//  IntentHandler.swift
//  WalletExtension
//
//  Created by Ahmed Wahdan on 03/06/2024.
//

import Intents
import PassKit
import Security

class IntentHandler: PKIssuerProvisioningExtensionHandler {
  var cards: [Card] = []
  
  override func status(completion: @escaping (PKIssuerProvisioningExtensionStatus) -> Void) {
      let status = PKIssuerProvisioningExtensionStatus()
      
      guard let userInfoString = getUserInfo(isUIExtension: false),
            let cardsString = getCards(),
            let userInfo = parseUserInfo(from: userInfoString),
            let cards = CardParser.parseCards(from: cardsString) else {
        print("Failed to parse userInfoString or cardsString or no data found in Keychain")
        status.requiresAuthentication = true
        status.passEntriesAvailable = false
        status.remotePassEntriesAvailable = false
        completion(status)
        return
      }
      
      self.cards = cards
      status.requiresAuthentication = true
      status.passEntriesAvailable = !cards.isEmpty
      status.remotePassEntriesAvailable = !cards.isEmpty
      
      completion(status)
    }
    
  
  override func passEntries(completion: @escaping ([PKIssuerProvisioningExtensionPassEntry]) -> Void) {
    guard let cardsString = getCards(),
          let cards = CardParser.parseCards(from: cardsString) else {
      print("Failed to parse cards or no cards found in Keychain")
      completion([])
      return
    }
    
    self.cards = cards
    let entries = cards.compactMap { createPassEntry(for: $0) }
    completion(entries)
  }
  
  override func remotePassEntries(completion: @escaping ([PKIssuerProvisioningExtensionPassEntry]) -> Void) {
    guard let cardsString = getCards(),
          let cards = CardParser.parseCards(from: cardsString) else {
      print("Failed to parse cards or no cards found in Keychain")
      completion([])
      return
    }
    
    let remoteEntries = cards.compactMap { createPassEntry(for: $0) }
    completion(remoteEntries)
  }
  
  override open func generateAddPaymentPassRequestForPassEntryWithIdentifier(
    _ identifier: String,
    configuration: PKAddPaymentPassRequestConfiguration,
    certificateChain certificates: [Data],
    nonce: Data,
    nonceSignature: Data,
    completionHandler completion: @escaping (PKAddPaymentPassRequest?) -> Void
  ) {
    let apexCertificates = certificates.map { $0.base64EncodedString() }
    let requestData = ProvisioningRequest(
      nonce: nonce.hexEncodedString(),
      nonceSignature: nonceSignature.hexEncodedString(),
      apexCertificates: apexCertificates,
      networkName: getNetworkName(for: identifier),
      vpan: configuration.primaryAccountIdentifier ?? ""
    )
    
    provisionApplePay(requestData: requestData) { result in
      switch result {
      case .success(let (response, headers)):
        let request = self.createPaymentPassRequest(from: response.body)
        completion(request)
      case .failure(let error):
        print("Error: \(error)")
        completion(nil)
      }
    }
  }
}

/*
 VisaMadaCo
 visaPlatinumRevamp
 madaRevamp
 visaSignatureRevamp
 visaAlahliRevamp
 
 CARD_CODE = {
 AL_AHLI: '0005',
 MADA: '0003',
 SIGNATURE: '0004',
 PLATINUM: '0001',
 };
 
 v1/cards/apple-pay/provisioning
 
 ephemeralPublicKey
 wrappedKey
 encryptedPassData
 activiationData
 
 */
