package com.urpay.consumer.module.emitter;
import android.util.Log;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.modules.core.DeviceEventManagerModule;

import java.util.HashMap;
import java.util.Map;

import javax.annotation.Nullable;

public class EventEmitter extends ReactContextBaseJavaModule {

    private static ReactApplicationContext reactContext;

    public EventEmitter(ReactApplicationContext context) {
        super(context);
        reactContext = context;
    }

    @Override
    public String getName() {
        return "EventEmitter";
    }

    @Nullable
    @Override
    public Map<String, Object> getConstants() {
        final Map<String, Object> constants = new HashMap<>();
        constants.put("onBoxTapped", "onBoxTapped");
        return constants;
    }

    public static void sendEvent(String eventName, @Nullable WritableMap params) {
        if (reactContext != null && reactContext.hasActiveReactInstance()) {
            Log.d("EventEmitter", "Sending event: " + eventName);
            reactContext
                    .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
                    .emit(eventName, params);
        }
    }

    @Override
    public void initialize() {
        super.initialize();
        Log.d("EventEmitter", "Module initialized");
    }

    @Override
    public void onCatalystInstanceDestroy() {
        super.onCatalystInstanceDestroy();
        Log.d("EventEmitter", "Catalyst instance destroyed");
    }
}
