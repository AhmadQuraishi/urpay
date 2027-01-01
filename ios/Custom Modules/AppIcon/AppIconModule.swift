//
//  AppIconModule.swift
//  DWP
//
//  Exposes UIApplication.setAlternateIconName to React Native.
//
//  Alternate icons must be added to Images.xcassets as App Icon sets and listed in the
//  DWP target build setting `ASSETCATALOG_COMPILER_ALTERNATE_APPICON_NAMES`.
//

import Foundation
import UIKit

@objc(AppIconModule)
class AppIconModule: NSObject, RCTBridgeModule {

  static func moduleName() -> String! {
    return "AppIconModule"
  }

  static func requiresMainQueueSetup() -> Bool {
    return false
  }

  /// Sets the app icon. Pass nil to restore the primary icon.
  /// Resolves with the icon name now in effect (nil for primary).
  @objc
  func setIcon(_ iconName: NSString?,
               resolver resolve: @escaping RCTPromiseResolveBlock,
               rejecter reject: @escaping RCTPromiseRejectBlock) {
    let targetName = AppIconModule.resolveAlternateName(iconName as String?)

    DispatchQueue.main.async {
      let app = UIApplication.shared

      guard app.supportsAlternateIcons else {
        reject("E_NOT_SUPPORTED", "Alternate app icons are not supported on this device", nil)
        return
      }

      // UIKit fails the change if the app is not in the foreground.
      guard app.applicationState == .active else {
        reject("E_APP_NOT_ACTIVE", "App icon can only be changed while the app is active", nil)
        return
      }

      // Already applied: skip so the system alert isn't shown again.
      if app.alternateIconName == targetName {
        resolve(targetName)
        return
      }

      app.setAlternateIconName(targetName) { error in
        if let error = error {
          reject("E_SET_ICON_FAILED", error.localizedDescription, error)
        } else {
          resolve(targetName)
        }
      }
    }
  }

  private static func resolveAlternateName(_ name: String?) -> String? {
    guard let name = name?.trimmingCharacters(in: .whitespaces), !name.isEmpty else {
      return nil
    }
    if name.caseInsensitiveCompare("default") == .orderedSame || name == primaryIconName {
      return nil
    }
    return name
  }

  private static let primaryIconName: String = {
    let icons = Bundle.main.object(forInfoDictionaryKey: "CFBundleIcons") as? [String: Any]
    let primary = icons?["CFBundlePrimaryIcon"] as? [String: Any]
    return primary?["CFBundleIconName"] as? String ?? "AppIcon"
  }()
}
