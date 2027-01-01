package com.github.razir.progressbutton;

import android.content.Context;
import android.os.Handler;
import android.os.Looper;
import android.util.Log;
import android.widget.Toast;

import java.io.File;

public class TamperAction {
    private static String sLogTag = "[ProgressButtonAAR]";
    
    public static void debuggerDetectionNonTamperAction() {
        Log.i(sLogTag, "DDG: Tampering not detected");
    }

    public static void debuggerDetectionTamperAction() {
        Log.i(sLogTag, "DDG: Tampering detected");
    }

    public static void rootDetectionNonTamperAction() {
        Log.i(sLogTag, "RDG: Tampering not detected");
    }

    public static void rootDetectionTamperAction() {
        Log.i(sLogTag, "RDG: Tampering detected");
    }

    public static void hookDetectionNonTamperAction() {
        Log.i(sLogTag, "HDG: Tampering not detected");
    }

    public static void hookDetectionTamperAction() {
        Log.i(sLogTag, "HDG: Tampering detected");
    }

    public static void emulatorDetectionNonTamperAction() {
        Log.i(sLogTag, "EDG: Emulator not detected");
    }

    public static void emulatorDetectionTamperAction() {
        Log.i(sLogTag, "EDG: Emulator detected");
    }

    public static void checksumTamperAction() {
        Log.i(sLogTag, "Checksum: mismatch");
    }

    public static void checksumNonTamperAction() {
        Log.i(sLogTag, "Checksum: valid");
    }

    public static void virtualizationDetectionTamperAction() {
        Log.i(sLogTag, "VD: Tampering detected");
    }

    public static void virtualizationDetectionNonTamperAction() {
        Log.i(sLogTag, "VD: Tampering not detected");
    }

    public static void customGuardTamperAction() {
        Log.i(sLogTag, "CG: Tampering detected");
    }

    public static void customGuardNonTamperAction() {
        Log.i(sLogTag, "CG: Tampering not detected");
    }

    public static void dynamicInstrumentationDetectionNonTamperAction() {
        Log.i(sLogTag, "DID: Tampering not detected");
    }

    public static void dynamicInstrumentationDetectionTamperAction() {
        Log.i(sLogTag, "DID: Tampering detected");
    }

    public static void resourceVerificationNonTamperAction() {
        Log.i(sLogTag, "RVG: Tampering not detected");
    }

    public static void resourceVerificationTamperAction() {
        Log.i(sLogTag, "RVG: Tampering detected");
    }

    public static void protectionIntegrityNonTamperAction() {
        Log.i(sLogTag, "PIG: Tampering not detected");
    }

    public static void protectionIntegrityTamperAction() {
        Log.i(sLogTag, "PIG: Tampering detected");
    }

    public static void usbDebuggingModeDetectionNonTamperAction() {
        Log.i(sLogTag, "USB-DMG: Tampering not detected");
    }

    public static void usbDebuggingModeDetectionTamperAction() {
        Log.i(sLogTag, "USB-DMG: Tampering detected");
    }

    public static void sideloadingDetectionNonTamperAction() {
        Log.i(sLogTag, "SLD: Tampering not detected");
    }

    public static void sideloadingDetectionTamperAction() {
        Log.i(sLogTag, "SLD: Tampering detected");
    }

    public static void accessibilityServiceDetectionNonTamperAction() {
        Log.i(sLogTag, "ASDG: Tampering not detected");
    }

    public static void accessibilityServiceDetectionTamperAction() {
        Log.i(sLogTag, "ASDG: Tampering detected");
    }

    public static void bootloaderIntegrityNonTamperAction() {
        Log.i(sLogTag, "BIG: Tampering not detected");
    }

    public static void bootloaderIntegrityTamperAction() {
        Log.i(sLogTag, "BIG: Tampering detected");
    }
}
