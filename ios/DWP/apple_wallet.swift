//
//  apple_wallet.swift
//  DWP
//
//  Created by khaled jabari on 30/03/2021.
//

import Foundation
import PassKit
import UIKit

typealias completedPaymentProcessHandler = (PKAddPaymentPassRequest) -> Void
@objc(AppleWallet)

class AppleWallet:NSObject, RCTBridgeModule{

  static func moduleName()->String!{
    return "AppleWallet"
  }

  var completionHandler: completedPaymentProcessHandler?
  var resultCallback:RCTResponseSenderBlock?
  var finalCallback:RCTResponseSenderBlock?


  @objc
  func Initiate(_ name:NSString, cardSuffix:NSString, callback successCallback: @escaping RCTResponseSenderBlock) -> Void{
    print(name,cardSuffix)
    self.resultCallback = successCallback
    _ = InitiateRequest(name as String,cardSuffix as String)
    self.finalCallback = nil
  }

  @objc
  func CheckAvailability(_ successCallback: @escaping RCTResponseSenderBlock) -> Void{
    successCallback([IsPasskitAvailable()])
  }


  @objc
  func CheckIfWatchPaired(_ successCallback: @escaping RCTResponseSenderBlock) -> Void{
    let remotePassLibrary = PKPass.init()
    successCallback([remotePassLibrary.isRemotePass])
  }

  @objc
  func CheckIfCardAdded(_ cardSuffix:NSString, callback successCallback: @escaping RCTResponseSenderBlock) -> Void{
    let passLibrary = PKPassLibrary.init()
    let paymentPasses = passLibrary.passes(of: .payment)
    let remotePasses = passLibrary.remotePaymentPasses()
    var cardsList = [String]()
    var cardsListRemote = [String]()

    let paymentPassesArray = paymentPasses.map { $0.paymentPass?.primaryAccountNumberSuffix ?? "" }
    let remotePassesArray = remotePasses.map { $0.primaryAccountNumberSuffix }
    AppleWalletExtension.shared.storePasses(paymentPasses: paymentPassesArray, remotePasses: remotePassesArray)

    for pass in remotePasses {
      guard let paymentPass = pass.paymentPass else {
        successCallback(["null"])
        return
      }

      // or check by suffix paymentPass.primaryAccountNumberSuffix
      var allowed=true
      if #available(iOS 13.4, *) {
        allowed = passLibrary.canAddPaymentPass(withPrimaryAccountIdentifier: paymentPass.primaryAccountIdentifier)
      } else {
        // Fallback on earlier versions
        allowed = true
      }

      if(allowed){
        cardsListRemote.append("Y"+paymentPass.primaryAccountNumberSuffix)
      }else{
        cardsListRemote.append("N"+paymentPass.primaryAccountNumberSuffix)
      }

    }

    for pass in paymentPasses {
      guard let paymentPass = pass.paymentPass else {
        successCallback(["null"])
        return
      }

      print(paymentPass.primaryAccountIdentifier)
      // or check by suffix paymentPass.primaryAccountNumberSuffix
      var allowed=true
      if #available(iOS 13.4, *) {
        allowed = passLibrary.canAddPaymentPass(withPrimaryAccountIdentifier: paymentPass.primaryAccountIdentifier)
      } else {
        // Fallback on earlier versions
        allowed = true
      }

      if(allowed){
        cardsList.append("Y"+paymentPass.primaryAccountNumberSuffix)
      }else{
        cardsList.append("N"+paymentPass.primaryAccountNumberSuffix)
      }

    }
    successCallback([cardsList,cardsListRemote])
  }

  @objc
  func IsPasskitAvailable() -> Bool {
    if(PKAddPaymentPassViewController.canAddPaymentPass()){
      print("\n\nYES AVAILABLE")
      return(true)
    }else{
      print("\n\n NO NO AVAILABLE")
      return(false)
    }
  }

  @objc
  func InitiateRequest(_ cardHolderName:String, _ cardSuffix:String) -> Bool {
    guard let configuration = PKAddPaymentPassRequestConfiguration(encryptionScheme: .RSA_V2) else {
      return false
    }
    configuration.cardholderName = cardHolderName
    configuration.primaryAccountSuffix = cardSuffix
    configuration.primaryAccountIdentifier = getPrimaryAccountIdentifier(cardSuffix)

    guard let enrollViewController = PKAddPaymentPassViewController(requestConfiguration: configuration, delegate: self) else {
      return false
    }

    // 5
      DispatchQueue.main.async {
      let delegate = UIApplication.shared.delegate as? AppDelegate
      guard let rootVC = delegate?.window?.rootViewController else { return }
      rootVC.present(enrollViewController, animated: true, completion: nil)
    }
     return true

  }

  func getPrimaryAccountIdentifier(_ suffix:String) -> String{
    let passLibrary = PKPassLibrary.init()
    let pass = passLibrary.passes(of: .payment)
    let desiredPasses = pass.filter{$0.paymentPass?.primaryAccountNumberSuffix == suffix}
    if(desiredPasses.count == 1){
      return desiredPasses.first!.paymentPass?.primaryAccountIdentifier ?? ""
    }
    return ""
  }

  func result(){
    print("done")
    guard let callback = self.finalCallback else { return }
    callback(["finished"])
    self.finalCallback = nil
  }

  @objc
  func ConfirmRequest(_ activiationData:NSString, encryptedPassData:NSString,wrappedKey:NSString,ephemeralPublicKey:NSString, callback successCallback: @escaping RCTResponseSenderBlock) -> Void{

    let request = PKAddPaymentPassRequest()
    self.finalCallback = successCallback
    request.activationData=Data(base64Encoded: activiationData as String, options: [])
    request.encryptedPassData=Data(base64Encoded: encryptedPassData as String, options: [])

    if wrappedKey != "" {
      request.wrappedKey = Data(base64Encoded: wrappedKey as String, options: [])
    }
    if ephemeralPublicKey != "" {
      request.ephemeralPublicKey = Data(base64Encoded: ephemeralPublicKey as String, options: [])
    }

    print("BEFORE")
    guard let callback = self.completionHandler else { return }
    callback(request)
    self.completionHandler = nil
    print("AFTER")
  }

}

extension AppleWallet: PKAddPaymentPassViewControllerDelegate {
  func addPaymentPassViewController(
    _ controller: PKAddPaymentPassViewController,
    generateRequestWithCertificateChain certificates: [Data],
    nonce: Data, nonceSignature: Data,
    completionHandler handler: @escaping (PKAddPaymentPassRequest) -> Void) {

      self.completionHandler = handler

      var certificatesList = [String]()
      for key in certificates{
        print(key.base64EncodedString())
        certificatesList.append(key.base64EncodedString())
      }
      let result :NSDictionary=[
        "nonce":nonce.hexEncodedString(),
        "nonceSignature":nonceSignature.hexEncodedString(),
        "certificates":certificatesList
      ]
      
      guard let callback = self.resultCallback else { return }
      callback([result])
      self.resultCallback = nil

      // Perform the bridge from Apple -> Issuer -> Apple
    }

  func addPaymentPassViewController(
    _ controller: PKAddPaymentPassViewController,
    didFinishAdding pass: PKPaymentPass?,
    error: Error?) {
      let delegate = UIApplication.shared.delegate as? AppDelegate
      guard let rootVC = delegate?.window?.rootViewController else { return }
      rootVC.dismiss(animated: true, completion: nil)
      // This method will be called when enroll process ends (with success / error)
      guard let callback = self.finalCallback else { return }
      callback(["finished"])
      self.finalCallback = nil;
    }
}

extension Data {
  struct HexEncodingOptions: OptionSet {
    let rawValue: Int
    static let upperCase = HexEncodingOptions(rawValue: 1 << 0)
  }

  func hexEncodedString(options: HexEncodingOptions = []) -> String {
    let format = options.contains(.upperCase) ? "%02hhX" : "%02hhx"
    return self.map { String(format: format, $0) }.joined()
  }
}
 
