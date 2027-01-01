package com.urpay.consumer.module.ar.supportChecker;

// import android.content.Intent;
// import android.content.pm.PackageInfo;
// import android.content.pm.PackageManager;
// import android.net.Uri;
// import android.util.Log;

// import com.facebook.react.bridge.Promise;
// import com.facebook.react.bridge.ReactApplicationContext;
// import com.facebook.react.bridge.ReactContextBaseJavaModule;
// import com.facebook.react.bridge.ReactMethod;
// import com.google.ar.core.ArCoreApk;
// import com.google.ar.core.exceptions.UnavailableDeviceNotCompatibleException;

public class ARSupportChecker extends ReactContextBaseJavaModule {

//     public ARSupportChecker(ReactApplicationContext reactContext) {
//         super(reactContext);
//     }

//     @Override
//     public String getName() {
//         return "ARSupportChecker";
//     }

//     private boolean appInstalledOrNot(String uri) {
//         PackageManager pm = getReactApplicationContext().getPackageManager();
//         try {
//             PackageInfo packageInfo = pm.getPackageInfo(uri, PackageManager.GET_ACTIVITIES);

//             return packageInfo.versionCode >=  242050490;
//         } catch (PackageManager.NameNotFoundException e) {
//         }

//         return false;
//     }
//     @ReactMethod
//     public void isDeviceARSupported(Promise promise) {
//         try {
//             ArCoreApk.Availability availability = ArCoreApk.getInstance().checkAvailability(getReactApplicationContext());
//             if (!availability.isSupported()) {
//                 promise.resolve(false);
//             } else if (availability == ArCoreApk.Availability.UNSUPPORTED_DEVICE_NOT_CAPABLE) {
//                 promise.resolve(false);
//             }


//         } catch (Exception e) {
//             promise.resolve(false); // Return false in case of any exception
//         }
//         promise.resolve(true);
//     }

//     @ReactMethod
//     public void isARCoreInstalled(Promise promise) {
//         try {
//         String packageID = "com.google.ar.core";
//         String marketUrl = "https://play.google.com/store/apps/details?id=com.google.ar.core&hl=en&pli=1";
//         boolean isAppInstalled = appInstalledOrNot(packageID);

//         if(isAppInstalled) {
//             promise.resolve(true);
//         } else {
        
//             //This intent will help you to launch if the package is already installed
//             try {
//                 getCurrentActivity().startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=" + packageID)));
//             } catch (android.content.ActivityNotFoundException anfe) {
//                 getCurrentActivity().startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("https://play.google.com/store/apps/details?id=" + packageID)));
//             }


//             promise.resolve(false);
//         }
//         } catch (Exception e) {
//             promise.resolve(false); // Handle exceptions gracefully
//         }
// //        try {
// //            ArCoreApk.InstallStatus installStatus = ArCoreApk.getInstance().requestInstall(getCurrentActivity(), true);
// //            if (installStatus == ArCoreApk.InstallStatus.INSTALLED) {
// //                promise.resolve(true);
// //            } else {
// //                promise.resolve(false);
// //            }
// //        } catch (UnavailableDeviceNotCompatibleException e) {
// //            promise.resolve(false); // Return false if ARCore isn't supported
// //        } catch (Exception e) {
// //            promise.resolve(false); // Handle exceptions gracefully
// //        }
//     }
}
