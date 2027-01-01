//
//  IntentViewController+DigitEntry.swift
//  WalletExtensionUI
//
//  Created by Ahmed Wahdan on 23/06/2024.
//

import Foundation

extension IntentViewController: DigitEntryViewDelegate {
    func digitsDidFinish(_ digitEntryView: DigitEntryView) {
        print("digitEntryView: \(digitEntryView.text)")
        guard let userInfoString = getUserInfo(),
              let userInfo = parseUserInfo(from: userInfoString) else {
            print("Failed to parse user info")
            return
        }
        
        if userInfo.passcode == digitEntryView.text {
            performLogin()
        } else {
            print("invalid passcode")
            AMToaster.toast("invalid passcode", in: self)
        }
    }
}
