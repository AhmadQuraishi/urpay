//
//  apple_wallet.swift
//  DWP
//
//  Created by khaled jabari on 30/03/2021.
//

import Foundation
import PassKit

@objc(AppleWallet)

class AppleWallet:NSObject, RCTBridgeModule{
  
  static func moduleName()->String!{
    return "AppleWallet";
  }
  
  
  
  @objc
  func TestPrint(_ text:NSString) -> Void{
    print(text);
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
            //present(enrollViewController, animated: true, completion: nil)
    return true
    
  }
}

extension AppleWallet: PKAddPaymentPassViewControllerDelegate {
    func addPaymentPassViewController(
        _ controller: PKAddPaymentPassViewController,
        generateRequestWithCertificateChain certificates: [Data],
        nonce: Data, nonceSignature: Data,
        completionHandler handler: @escaping (PKAddPaymentPassRequest) -> Void) {
      
      print("\n\nAdd Payment Pass View Controller ----- 1")
        
        // Perform the bridge from Apple -> Issuer -> Apple
    }
    
    func addPaymentPassViewController(
        _ controller: PKAddPaymentPassViewController,
        didFinishAdding pass: PKPaymentPass?,
        error: Error?) {
        
        // This method will be called when enroll process ends (with success / error)
    }
}
