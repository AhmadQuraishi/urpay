package com.github.razir.progressbutton

import android.content.Context

class Tools {
    companion object {
        private lateinit var sContext: Context

        @JvmStatic
        fun setContext(context: Context) {
            sContext = context
        }

        @JvmStatic
        fun getContext(): Context = sContext

        @JvmStatic
        fun customGuardCall(context: Context): Boolean {
            return context.applicationInfo.minSdkVersion < 20;
        }
    }
}
