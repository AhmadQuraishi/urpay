package com.urpay.consumer

import android.app.Application
import com.facebook.react.PackageList
import com.facebook.react.ReactApplication
import com.facebook.react.ReactNativeApplicationEntryPoint.loadReactNative
import com.facebook.react.ReactHost
import com.facebook.react.ReactNativeHost
import com.facebook.react.ReactPackage
import com.facebook.react.defaults.DefaultReactHost.getDefaultReactHost
import com.facebook.react.defaults.DefaultReactNativeHost
import com.facebook.react.soloader.OpenSourceMergedSoMapping
import com.facebook.soloader.SoLoader
import com.microsoft.codepush.react.CodePush
import com.urpay.consumer.BuildConfig
// AR disabled
// import com.urpay.consumer.module.ar.ARGamePackage
// import com.urpay.consumer.module.ar.supportChecker.ARSupportPackage
import com.urpay.consumer.module.emitter.EventEmitterPackage
import com.urpay.consumer.SamsungPay.SamsungPayPackage
import io.branch.rnbranch.RNBranchModule

class MainApplication : Application(), ReactApplication {

    companion object {
        @JvmStatic
        fun getAppContext(): MainApplication? {
            return instance
        }

        private var instance: MainApplication? = null
    }

    private fun getReactPackages(): List<ReactPackage> {
        @Suppress("UnnecessaryVariable")
        val packages = PackageList(this).packages.toMutableList()
        // Packages that cannot be autolinked yet can be added manually here, for example:
        // packages.add(MyReactNativePackage())
        packages.add(SharedStoragePackager())
        packages.add(SamsungPayPackage())
        packages.add(JailRootedPackage())
        // AR disabled
        // packages.add(ARGamePackage())
        packages.add(EventEmitterPackage())
        // packages.add(ARSupportPackage())
        return packages
    }

    private val mReactNativeHost: ReactNativeHost = object : DefaultReactNativeHost(this) {
        override fun getUseDeveloperSupport(): Boolean {
            return BuildConfig.DEBUG
        }

        override fun getPackages(): List<ReactPackage> {
            return getReactPackages()
        }

        override fun getJSMainModuleName(): String {
            return "index"
        }

        override val isNewArchEnabled: Boolean
            get() = BuildConfig.IS_NEW_ARCHITECTURE_ENABLED

        override val isHermesEnabled: Boolean
            get() = BuildConfig.IS_HERMES_ENABLED
    }

    override val reactNativeHost: ReactNativeHost
        get() = mReactNativeHost

    override val reactHost: ReactHost by lazy {
        getDefaultReactHost(
            context = applicationContext,
            packageList = getReactPackages(),
            jsMainModulePath = "index",
            jsBundleFilePath = CodePush.getJSBundleFile(),
            useDevSupport = BuildConfig.DEBUG,
        )
    }

    override fun onCreate() {
        super.onCreate()
        instance = this
        loadReactNative(this)
        // Branch Instance
        RNBranchModule.getAutoInstance(this)
    }
}
