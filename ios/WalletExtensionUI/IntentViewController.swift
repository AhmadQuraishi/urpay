//
//  IntentViewController.swift
//  WalletExtensionUI
//
//  Created by Ahmed Wahdan on 03/06/2024.
//

import UIKit
import PassKit
import LocalAuthentication

class IntentViewController: UIViewController, PKIssuerProvisioningExtensionAuthorizationProviding {
  @objc var completionHandler: ((PKIssuerProvisioningExtensionAuthorizationResult) -> Void)?
  
  @IBOutlet var digitEntryView: DigitEntryView! {
    didSet {
      digitEntryView.numberOfDigits = 4
      digitEntryView.digitBackgroundColor = .white
      digitEntryView.digitCornerStyle = .radius(8)
      digitEntryView.digitBorderColor = .white
      digitEntryView.digitBorderWidth = 1
      digitEntryView.nextDigitBorderColor = .blueColor
      digitEntryView.digitColor = .black
      digitEntryView.layer.borderWidth = 0
    }
  }
  
  @IBOutlet var authButton: UIButton! {
    didSet {
      authButton.layer.cornerRadius = 8
    }
  }
  
  override func viewDidLoad() {
    super.viewDidLoad()
    navigationItem.title = " "
    digitEntryView.delegate = self
  }
  
  @IBAction func authButtonTouched() {
    authenticateUser()
  }

}
