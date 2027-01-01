//
//  IntentViewController+Biometrics.swift
//  WalletExtensionUI
//
//  Created by Ahmed Wahdan on 23/06/2024.
//

import LocalAuthentication

extension IntentViewController {
  func authenticateUser() {
    let context = LAContext()
    var error: NSError?
    
    // Check if biometric authentication is available
    if context.canEvaluatePolicy(.deviceOwnerAuthenticationWithBiometrics, error: &error) {
      context.evaluatePolicy(.deviceOwnerAuthenticationWithBiometrics, localizedReason: "Authenticate to proceed") { [weak self] success, evaluationError in
        if let evaluationError = evaluationError {
          print("evaluationError: \(evaluationError)")
        }
        DispatchQueue.main.async {
          if success {
            self?.performLogin()
          } else {
            // Handle failure
          }
        }
      }
    } else {
      // Provide manual authentication as a fallback
      print("Please enter your credentials")
    }
  }
}
