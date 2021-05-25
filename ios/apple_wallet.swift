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
    func TestPrint(_ text:NSString,  callback successCallback: @escaping RCTResponseSenderBlock) -> Void{
    print(text);
    //successCallback(["AHMEDDDDDDD"]);
    resultCallback = successCallback;
    IsPasskitAvailable();
    InitiateRequest("khaled Jabari","2334");
    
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
      
        print("\n\nAdd Payment Pass View Controller ----- 1",nonce.base64EncodedString());
        print("\n\nAdd Payment Pass View Controller ----- 2",nonceSignature.base64EncodedString());
        print("\n\nAdd Payment Pass View Controller ----- 3",certificates[0].base64EncodedString());
        print("\n\nAdd Payment Pass View Controller ----- 4",certificates[1].base64EncodedString());
        
        
        var certificatesList = [String]()
        for key in certificates{
            print(key.base64EncodedString());
            certificatesList.append(key.base64EncodedString());
        }
        let result :NSDictionary=[
            "nonce":nonce.base64EncodedString(),
            "nonceSignature":nonceSignature.base64EncodedString(),
            "certificates":certificatesList
        ]
        self.resultCallback!([result]);
        
        // Perform the bridge from Apple -> Issuer -> Apple
    }
    
    func addPaymentPassViewController(
        _ controller: PKAddPaymentPassViewController,
        didFinishAdding pass: PKPaymentPass?,
        error: Error?) {
        print("FINISHED")
        let delegate = UIApplication.shared.delegate as? AppDelegate
        delegate?.window.rootViewController?.dismiss(animated: true, completion: nil)
        // This method will be called when enroll process ends (with success / error)
    }
}
