import UIKit
import CodePush
import React
import React_RCTAppDelegate
import ReactAppDependencyProvider
import Firebase
import GoogleMaps
import RNBranch
import RNCPushNotificationIOS
import UserNotifications
import AppTrackingTransparency

@main
class AppDelegate: UIResponder, UIApplicationDelegate, UNUserNotificationCenterDelegate {
    var window: UIWindow?
    
    var reactNativeDelegate: ReactNativeDelegate?
    var reactNativeFactory: RCTReactNativeFactory?
    
    func application(
        _ application: UIApplication,
        didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil
    ) -> Bool {
        // Implementation deeplink branch io
        RNBranch.initSession(launchOptions: launchOptions, isReferrable: true)
        
        // Configure React Native cache limits
        RCTSetImageCacheLimits(4 * 1024 * 1024, 200 * 1024 * 1024)
        
        // Configure Google Maps
        GMSServices.provideAPIKey("AIzaSyAh5BacSQ5rIqdxI6prcm6VCYBo3GautsI")
        
        // Configure Firebase
        if FirebaseApp.app() == nil {
            FirebaseApp.configure()
        }
        
        // Print all available fonts (for debugging)
        for family in UIFont.familyNames {
            print(family)
            for name in UIFont.fontNames(forFamilyName: family) {
                print("---> \(name)")
            }
        }
        
        // Configure React Native
        let delegate = ReactNativeDelegate()
        let factory = RCTReactNativeFactory(delegate: delegate)
        delegate.dependencyProvider = RCTAppDependencyProvider()
        
        reactNativeDelegate = delegate
        reactNativeFactory = factory
        
        window = UIWindow(frame: UIScreen.main.bounds)
        
        factory.startReactNative(
            withModuleName: "DWP",
            in: window,
            launchOptions: launchOptions
        )
        
        // LaunchScreen issue fix
        if let rootView = window?.rootViewController?.view as? RCTRootView {
            let storyboard = UIStoryboard(name: "LaunchScreen", bundle: nil)
            if let launchScreenVC = storyboard.instantiateInitialViewController() {
                rootView.loadingView = launchScreenVC.view
            }
        }
        
        // Define UNUserNotificationCenter
        let center = UNUserNotificationCenter.current()
        center.delegate = self
        
        return true
    }
    
    // MARK: - UNUserNotificationCenterDelegate
    
    func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        willPresent notification: UNNotification,
        withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void
    ) {
        print("This is device notification: \(notification.request.content.userInfo)")
        completionHandler([.sound, .alert, .badge])
    }
    
    func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        didReceive response: UNNotificationResponse,
        withCompletionHandler completionHandler: @escaping () -> Void
    ) {
        RNCPushNotificationIOS.didReceive(response)
        completionHandler()
    }
    
    // MARK: - Remote Notifications
    
    func application(
        _ application: UIApplication,
        didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data
    ) {
        let tokenString = String(format: "Device Token=%@", deviceToken as CVarArg)
        print("This is device token: \(deviceToken)")
        let str = fetchDeviceToken(deviceToken)
        print("device token: \(str)")
        RNCPushNotificationIOS.didRegisterForRemoteNotifications(withDeviceToken: deviceToken)
    }
    
    func application(
        _ application: UIApplication,
        didReceiveRemoteNotification userInfo: [AnyHashable: Any],
        fetchCompletionHandler completionHandler: @escaping (UIBackgroundFetchResult) -> Void
    ) {
        print("This is device userInfo: \(userInfo)")
        RNCPushNotificationIOS.didReceiveRemoteNotification(userInfo, fetchCompletionHandler: completionHandler)
    }
    
    func application(
        _ application: UIApplication,
        didFailToRegisterForRemoteNotificationsWithError error: Error
    ) {
        RNCPushNotificationIOS.didFailToRegisterForRemoteNotificationsWithError(error)
    }
    
    // MARK: - Deep Linking
    
    func application(
        _ application: UIApplication,
        open url: URL,
        options: [UIApplication.OpenURLOptionsKey: Any] = [:]
    ) -> Bool {
        print("Widget url: \(url)")
        // Implement deep link branch io
        RNBranch.application(application, open: url, options: options)
        return RCTLinkingManager.application(application, open: url, options: options)
    }
    
    func application(
        _ application: UIApplication,
        continue userActivity: NSUserActivity,
        restorationHandler: @escaping ([UIUserActivityRestoring]?) -> Void
    ) -> Bool {
        RNBranch.continue(userActivity)
        return RCTLinkingManager.application(
            application,
            continue: userActivity,
            restorationHandler: restorationHandler
        )
    }
    
    // MARK: - App Tracking Transparency
    
    func applicationDidBecomeActive(_ application: UIApplication) {
        if #available(iOS 14, *) {
            ATTrackingManager.requestTrackingAuthorization { status in
                // Handle tracking authorization status if needed
            }
        }
    }
    
    // MARK: - Helper Methods
    
    private func fetchDeviceToken(_ deviceToken: Data) -> String {
        let length = deviceToken.count
        guard length > 0 else { return "" }
        
        let bytes = [UInt8](deviceToken)
        var hexString = ""
        for byte in bytes {
            hexString += String(format: "%02x", byte)
        }
        return hexString
    }
}

// MARK: - ReactNativeDelegate

class ReactNativeDelegate: RCTDefaultReactNativeFactoryDelegate {
    override func sourceURL(for bridge: RCTBridge) -> URL? {
        self.bundleURL()
    }
    
    override func bundleURL() -> URL? {
        #if DEBUG
        RCTBundleURLProvider.sharedSettings().jsBundleURL(forBundleRoot: "index")
        #else
        CodePush.bundleURL()
        #endif
    }
}
