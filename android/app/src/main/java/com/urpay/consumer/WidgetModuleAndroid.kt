package com.urpay.consumer

import android.appwidget.AppWidgetManager
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.google.gson.Gson
import com.google.gson.JsonParser
import com.google.gson.reflect.TypeToken

const val PREF_NAME = "orders_details"
const val ORDERS_KEY = "orders"

class WidgetModuleAndroid(private var context: ReactApplicationContext) :
    ReactContextBaseJavaModule(context) {
    override fun getName(): String {
        return "WidgetModuleAndroid"
    }

    @ReactMethod
    fun setOrders(ordersResponse: String?) {
        val ordersString =
            JsonParser.parseString(ordersResponse).asJsonObject.getAsJsonArray("orders").toString()
        saveOrders(ordersString)
        updateWidget()
    }


    @ReactMethod(isBlockingSynchronousMethod = true)
    fun isOrderExist() = getOrders(context)?.isNotEmpty() == true

    @ReactMethod
    fun addLastOrder(ordersResponse: String?) {
        val newOrder = Gson().fromJson(ordersResponse, Order::class.java)
        val currentOrders = getOrders(context)?.toMutableList() ?: mutableListOf()
        val isOrderExists = currentOrders.findLast { it.id == newOrder.id }
        if (isOrderExists != null) return
        if (currentOrders.isNotEmpty()) currentOrders.removeLast()
        currentOrders.add(0, newOrder)
        saveOrders(Gson().toJson(currentOrders))
        updateWidget()
    }

    private fun saveOrders(ordersString: String) {
        val editor = context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE).edit()
        editor.putString(ORDERS_KEY, ordersString)
        editor.apply()
    }

    private fun updateWidget(){
        val appContext = reactApplicationContext.applicationContext
        val intent = Intent(appContext, OrdersWidget::class.java)
        intent.setAction(AppWidgetManager.ACTION_APPWIDGET_UPDATE)
        val ids =
            AppWidgetManager.getInstance(appContext).getAppWidgetIds(
                ComponentName(
                    appContext, OrdersWidget::class.java
                )
            )
        intent.putExtra(AppWidgetManager.EXTRA_APPWIDGET_IDS, ids)
        appContext.sendBroadcast(intent)
    }


    companion object {
        fun getOrders(context: Context): List<Order>? {
            val sharedPref = context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE)
            val ordersString = sharedPref.getString(ORDERS_KEY, null)
            val itemType = object : TypeToken<List<Order>>() {}.type
            return Gson().fromJson<List<Order>>(ordersString, itemType)
        }
    }
}