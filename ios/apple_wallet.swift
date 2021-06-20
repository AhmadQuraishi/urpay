//
//  apple_wallet.swift
//  DWP
//
//  Created by khaled jabari on 30/03/2021.
//

import Foundation
import PassKit
import UIKit

@objc(AppleWallet)

class AppleWallet:NSObject, RCTBridgeModule{

  static func moduleName()->String!{
    return "AppleWallet";
  }

    var resultCallback:RCTResponseSenderBlock?=nil;

  @objc
  func Initiate(_ name:NSString, cardSuffix:NSString, callback successCallback: @escaping RCTResponseSenderBlock) -> Void{
    print(name,cardSuffix);
    resultCallback = successCallback;
    InitiateRequest(name as String,cardSuffix as String);

  }

  @objc
  func CheckAvailability(_ successCallback: @escaping RCTResponseSenderBlock) -> Void{
  successCallback([IsPasskitAvailable()])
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
    guard let configuration = PKAddPaymentPassRequestConfiguration(encryptionScheme: .ECC_V2) else {
                return false
            }
    configuration.cardholderName = cardHolderName
    configuration.primaryAccountSuffix = cardSuffix

    guard let enrollViewController = PKAddPaymentPassViewController(requestConfiguration: configuration, delegate: self) else {

                return false
            }

            // 5
    let delegate = UIApplication.shared.delegate as? AppDelegate
    delegate?.window.rootViewController?.present(enrollViewController, animated: true, completion: nil)
    return true

  }
}

extension AppleWallet: PKAddPaymentPassViewControllerDelegate {
    func addPaymentPassViewController(
        _ controller: PKAddPaymentPassViewController,
        generateRequestWithCertificateChain certificates: [Data],
        nonce: Data, nonceSignature: Data,
        completionHandler handler: @escaping (PKAddPaymentPassRequest) -> Void) {

        var certificatesList = [String]()
        for key in certificates{
            print(key.base64EncodedString());
            certificatesList.append(key.base64EncodedString());
        }
        let result :NSDictionary=[
            "nonce":nonce.hexEncodedString(),
            "nonceSignature":nonceSignature.hexEncodedString(),
            "certificates":certificatesList
        ]
        self.resultCallback!([result]);

        // Perform the bridge from Apple -> Issuer -> Apple
    }

    func addPaymentPassViewController(
        _ controller: PKAddPaymentPassViewController,
        didFinishAdding pass: PKPaymentPass?,
        error: Error?) {
        let delegate = UIApplication.shared.delegate as? AppDelegate
        delegate?.window.rootViewController?.dismiss(animated: true, completion: nil)
        // This method will be called when enroll process ends (with success / error)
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
