package com.urpay.consumer

import android.appwidget.AppWidgetManager
import android.content.BroadcastReceiver
import android.content.ComponentName
import android.content.Context
import android.content.Intent

class LanguageBroadcast : BroadcastReceiver() {
    override fun onReceive(context: Context?, intent: Intent?) {
        intent?.action?.let { action ->
            if (action == "android.intent.action.LOCALE_CHANGED") {
                val newIntent = Intent(context, OrdersWidget::class.java)
                newIntent.setAction(AppWidgetManager.ACTION_APPWIDGET_UPDATE)
                val ids =
                    AppWidgetManager.getInstance(context).getAppWidgetIds(
                        ComponentName(
                            context!!, OrdersWidget::class.java
                        )
                    )
                newIntent.putExtra(AppWidgetManager.EXTRA_APPWIDGET_IDS, ids)
                context.applicationContext.sendBroadcast(newIntent)
            }
        }
    }
}