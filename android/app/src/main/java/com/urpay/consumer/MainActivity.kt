package com.urpay.consumer

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.os.Build
import android.os.Bundle
import android.view.View
import androidx.annotation.Nullable
import androidx.fragment.app.FragmentManager
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultReactActivityDelegate
import io.branch.rnbranch.RNBranchModule

class MainActivity : ReactActivity() {
    
    companion object {
        @JvmField
        var mFragmentManager: FragmentManager? = null
    }

    /**
     * Returns the name of the main component registered from JavaScript. This is used to schedule
     * rendering of the component.
     */
    override fun getMainComponentName(): String {
        // **Config
        // int check = EmulatorDetector.isRunningInEmulator(context)
        // if (!BuildConfig.DEBUG){
        //     if(check != 0)
        //       throw new RuntimeException("This is an Emulator. Closing App Now")
        // }
        // EnvironmentCheckActivity checkEnv = new EnvironmentCheckActivity(this)
        // Config**
        return "DWP"
    }

    /**
     * Returns the instance of the [ReactActivityDelegate]. Here we use a util class [DefaultReactActivityDelegate]
     * which allows you to easily enable Fabric and Concurrent React (aka React 18) with two boolean flags.
     */
    override fun createReactActivityDelegate(): ReactActivityDelegate {
        return object : DefaultReactActivityDelegate(
            this,
            mainComponentName
        ) {
            override fun onWindowFocusChanged(hasFocus: Boolean) {
                if (currentReactContext != null) {
                    super.onWindowFocusChanged(hasFocus)
                }
            }
        }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        RNBranchModule.onNewIntent(intent)
    }

    // fix issue with react-native-screens
    override fun onCreate(savedInstanceState: Bundle?) {
       super.onCreate(null)
    mFragmentManager = supportFragmentManager
        
        val decorView = window.decorView
        val uiOptions = View.SYSTEM_UI_FLAG_HIDE_NAVIGATION or View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
        decorView.systemUiVisibility = uiOptions
    }

    override fun onStart() {
        super.onStart()
        RNBranchModule.initSession(intent.data, this)
    }

    override fun registerReceiver(
        receiver: BroadcastReceiver?,
        filter: IntentFilter
    ): Intent? {
        return if (Build.VERSION.SDK_INT >= 34 && applicationInfo.targetSdkVersion >= 34) {
            super.registerReceiver(receiver, filter, Context.RECEIVER_EXPORTED)
        } else {
            super.registerReceiver(receiver, filter)
        }
    }
}
