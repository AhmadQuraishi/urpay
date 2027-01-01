//
//  IntentViewController+Login.swift
//  WalletExtensionUI
//
//  Created by Ahmed Wahdan on 23/06/2024.
//

import Foundation

extension IntentViewController {
  func performLogin() {
    guard let userInfoString = getUserInfo(),
          let userInfo = parseUserInfo(from: userInfoString) else {
      print("Failed to parse user info")
      return
    }
    
    login(userInfo: userInfo) { result in
      switch result {
      case .success(let (response, headers)):
        print("Login successful!")
        StoreLoginData.shared.storeLoginData(response: response, headers: headers)
        // Handle the response and headers as needed
        self.completionHandler?(.authorized)
      case .failure(let error):
        print("Login failed with error: \(error.localizedDescription)")
        AMToaster.toast("Login failed with error: \(error.localizedDescription)", in: self)
      }
    }
  }
}
