package com.arxan.simplesimon

import android.app.Application
import android.content.Context
import com.github.razir.progressbutton.Tools

class SimpleSimonApplication : Application() {
    override fun attachBaseContext(base: Context?) {
        super.attachBaseContext(base)
        sAppInstance = this
        Tools.setContext(base!!)
    }

    override fun onCreate() {
        super.onCreate()
    }

    companion object {
        lateinit var sAppInstance: SimpleSimonApplication
    }
}