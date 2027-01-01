// ARGameViewManager.java
package com.urpay.consumer.module.ar;

import android.util.Log;
import com.facebook.react.bridge.ReadableArray;
import com.facebook.react.common.MapBuilder;
import com.facebook.react.uimanager.SimpleViewManager;
import com.facebook.react.uimanager.ThemedReactContext;
import java.util.Map;

public class ARGameViewManager extends SimpleViewManager<ARGameViewWrapper> {

    public static final String REACT_CLASS = "ARGameView";
    public static final String COMMAND_SHOW_OBJECT = "showObject";
    public static final String COMMAND_CLOSE_SESSION = "closeSession";

    @Override
    public String getName() {
        return REACT_CLASS;
    }

    @Override
    protected ARGameViewWrapper createViewInstance(ThemedReactContext reactContext) {
        return new ARGameViewWrapper(reactContext);
    }

    @Override
    public Map<String, Integer> getCommandsMap() {
        return MapBuilder.of(
                COMMAND_SHOW_OBJECT, 1,
                COMMAND_CLOSE_SESSION, 2
        );
    }

    @Override
    public void receiveCommand(ARGameViewWrapper view, String commandId, ReadableArray args) {
        //Log.d("ARGameViewManager", "Received command: " + commandId);
        switch (commandId) {
            case "showObject":
                Boolean showObject = args.getBoolean(0);  // Boolean argument passed from JS
                //Log.d("ARGameViewManager", "showObject: " + showObject);
                view.getARGameView().updateLocationAndPlaceObject(showObject);
                break;
            case "closeSession":
                //Log.d("ARGameViewManager", "Closing session.");
//                view.getARGameView().dispose();
                break;

            default:
                Log.w("ARGameViewManager", "Unknown command ID: " + commandId);
                break;
        }
    }



}
