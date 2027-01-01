package com.urpay.consumer

import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.util.Log
import android.widget.RemoteViews
import com.bumptech.glide.Glide
import com.bumptech.glide.load.resource.bitmap.RoundedCorners
import com.bumptech.glide.request.RequestOptions
import com.bumptech.glide.request.target.AppWidgetTarget
import com.urpay.consumer.WidgetModuleAndroid.Companion.getOrders
import java.util.Locale
import com.urpay.consumer.R.id
import com.urpay.consumer.R.layout
import com.urpay.consumer.R.mipmap




/**
 * Implementation of App Widget functionality.
 */
data class OrderPlaceHolder(
    val layoutId: Int,
    val imageId: Int
)

val ordersPlaceHolders = listOf(
    OrderPlaceHolder(id.order_1, id.order_image1),
    OrderPlaceHolder(id.order_2, id.order_image2),
    OrderPlaceHolder(id.order_3, id.order_image3)
)

class OrdersWidget : AppWidgetProvider() {
    override fun onUpdate(
        context: Context, appWidgetManager: AppWidgetManager, appWidgetIds: IntArray
    ) {
        // There may be multiple widgets active, so update all of them
        for (appWidgetId in appWidgetIds) {
            updateAppWidget(context, appWidgetManager, appWidgetId)
        }
    }

    override fun onEnabled(context: Context) {
        // Enter relevant functionality for when the first widget is created
    }

    override fun onDisabled(context: Context) {
        // Enter relevant functionality for when the last widget is disabled
    }

    override fun onReceive(context: Context?, intent: Intent?) {
        super.onReceive(context, intent)
    }
}

internal fun updateAppWidget(
    context: Context, appWidgetManager: AppWidgetManager, appWidgetId: Int
) {
    val views = RemoteViews(context.packageName, layout.orders_widget)
    val orders = getOrders(context)
    val currentAppLocale = Locale.getDefault().language


    Log.d("displayLanguage", Locale.getDefault().displayLanguage)
    ordersPlaceHolders.forEachIndexed { index: Int, orderPlaceHolder: OrderPlaceHolder ->
        views.removeAllViews(orderPlaceHolder.layoutId)
        orders?.getOrNull(index)?.let { order ->
            views.addView(orderPlaceHolder.layoutId, getOrderView(context, order , currentAppLocale == "ar"))
            val awt: AppWidgetTarget =
                object : AppWidgetTarget(context, orderPlaceHolder.imageId, views, appWidgetId) {
                    override fun onResourceReady(
                        resource: Bitmap,
                        transition: com.bumptech.glide.request.transition.Transition<in Bitmap>?
                    ) {
                        super.onResourceReady(resource, transition)
                    }
                }

            val options: RequestOptions =
                RequestOptions().override(150, 150).transform(RoundedCorners(25))
                    .placeholder(mipmap.ic_launcher)
                    .error(mipmap.ic_launcher)

            Glide.with(context.applicationContext)
                .asBitmap()
                .load(order.imageURL)
                .apply(options)
                .into(awt)
        }
    }
    views.setOnClickPendingIntent(id.main_container, getOrdersIntent(context))
    appWidgetManager.updateAppWidget(appWidgetId, views)
}