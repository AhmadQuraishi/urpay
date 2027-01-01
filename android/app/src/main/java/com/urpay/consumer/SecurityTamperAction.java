package com.urpay.consumer;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.DialogInterface;
import android.content.Intent;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.UiThreadUtil;

/**
 * Custom tamper action handler for DigitalAI security guards.
 * Shows user-friendly dialogs instead of terminating the app immediately.
 */
public class SecurityTamperAction {

    private static boolean isDialogShowing = false;

    /**
     * Called by DigitalAI when USB debugging mode is detected.
     * Shows a dialog asking the user to disable developer options.
     */
    public static void onUsbDebuggingDetected() {
        showSecurityDialog(
            "Developer Options Detected",
            "For your security, please disable Developer Options/USB Debugging in your device settings to continue using the app.",
            true,
            true
        );
    }

    /**
     * Called by DigitalAI when debugger is detected.
     * Shows a dialog asking the user to disable developer options.
     */
    public static void onDebuggerDetected() {
        showSecurityDialog(
            "Debugger Detected",
            "For your security, please disconnect any debugger and disable Developer Options to continue using the app.",
            true,
            true
        );
    }

    /**
     * Called by DigitalAI when dynamic instrumentation (Frida, etc.) is detected.
     */
    public static void onDynamicInstrumentationDetected() {
        showSecurityDialog(
            "Security Threat Detected",
            "A security threat has been detected on your device. The app cannot continue for your protection.",
            false,
            false
        );
    }

    /**
     * Called by DigitalAI when root is detected.
     * Shows a warning dialog to the user.
     */
    public static void onRootDetected() {
        showSecurityDialog(
            "Rooted Device Detected",
            "For your security, this app cannot run on rooted devices. Please use a non-rooted device.",
            false,
            false
        );
    }

    /**
     * Called by DigitalAI when emulator is detected.
     * Shows a warning dialog to the user.
     */
    public static void onEmulatorDetected() {
        showSecurityDialog(
            "Emulator Detected",
            "For your security, this app cannot run on emulators or virtual devices. Please use a physical device.",
            false,
            false
        );
    }

    /**
     * Called by DigitalAI when hook is detected.
     */
    public static void onHookDetected() {
        showSecurityDialog(
            "Security Threat Detected",
            "A security threat has been detected on your device. The app cannot continue for your protection.",
            false,
            false
        );
    }

    /**
     * Called by DigitalAI when virtual control is detected.
     */
    public static void onVirtualControlDetected() {
        showSecurityDialog(
            "Virtual Environment Detected",
            "For your security, this app cannot run in virtual environments.",
            false,
            false
        );
    }

    /**
     * Called by DigitalAI when virtualization is detected.
     */
    public static void onVirtualizationDetected() {
        showSecurityDialog(
            "Virtual Environment Detected",
            "For your security, this app cannot run on virtualized devices.",
            false,
            false
        );
    }

    /**
     * Called by DigitalAI when bootloader integrity issue is detected.
     */
    public static void onBootloaderIntegrityDetected() {
        showSecurityDialog(
            "Device Integrity Issue",
            "A device integrity issue has been detected. The app cannot continue for your protection.",
            false,
            false
        );
    }

    /**
     * Called by DigitalAI when sideloading is detected.
     */
    public static void onSideloadingDetected() {
        showSecurityDialog(
            "Unofficial Installation Detected",
            "This app was not installed from an official app store. Please download the app from Google Play Store.",
            false,
            false
        );
    }

    /**
     * Called by DigitalAI when checksum tampering is detected.
     */
    public static void onChecksumTamperDetected() {
        showSecurityDialog(
            "App Integrity Issue",
            "The app has been modified. Please reinstall the app from Google Play Store.",
            false,
            false
        );
    }

    /**
     * Shows a security dialog on the UI thread.
     *
     * @param title            Dialog title
     * @param message          Dialog message
     * @param showSettings     Whether to show a "Go to Settings" button
     * @param allowDismiss     Whether the user can dismiss without closing the app
     */
    private static void showSecurityDialog(
            final String title,
            final String message,
            final boolean showSettings,
            final boolean allowDismiss
    ) {
        if (isDialogShowing) {
            return;
        }

        new Handler(Looper.getMainLooper()).post(new Runnable() {
            @Override
            public void run() {
                try {
                    Activity activity = getCurrentActivity();
                    if (activity == null || activity.isFinishing() || activity.isDestroyed()) {
                        // If no activity, terminate app
                        
                        return;
                    }

                    isDialogShowing = true;

                    AlertDialog.Builder builder = new AlertDialog.Builder(activity)
                            .setTitle(title)
                            .setMessage(message)
                            .setCancelable(false);

                    // No buttons - user is blocked on this screen

                    AlertDialog dialog = builder.create();
                    
                    // Block back button
                    dialog.setOnKeyListener(new DialogInterface.OnKeyListener() {
                        @Override
                        public boolean onKey(DialogInterface dialogInterface, int keyCode, android.view.KeyEvent event) {
                            if (keyCode == android.view.KeyEvent.KEYCODE_BACK) {
                                return true; // Block back button
                            }
                            return false;
                        }
                    });
                    
                    dialog.setOnDismissListener(new DialogInterface.OnDismissListener() {
                        @Override
                        public void onDismiss(DialogInterface dialog) {
                            // If somehow dismissed, show again
                            if (!activity.isFinishing() && !activity.isDestroyed()) {
                                isDialogShowing = false;
                                showSecurityDialog(title, message, showSettings, allowDismiss);
                            }
                        }
                    });
                    dialog.show();

                } catch (Exception e) {
                    isDialogShowing = false;
                    // If we can't show dialog, terminate
                    
                }
            }
        });
    }

    /**
     * Gets the current foreground activity.
     */
    private static Activity getCurrentActivity() {
        try {
            MainApplication application = (MainApplication) MainApplication.getAppContext();
            if (application != null && application.getReactNativeHost() != null) {
                ReactApplicationContext reactContext = (ReactApplicationContext) 
                    application.getReactNativeHost().getReactInstanceManager().getCurrentReactContext();
                if (reactContext != null) {
                    return reactContext.getCurrentActivity();
                }
            }
        } catch (Exception e) {
            // Fallback
        }
        return null;
    }
}
