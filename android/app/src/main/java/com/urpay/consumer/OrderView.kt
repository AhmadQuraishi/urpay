package com.urpay.consumer

import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.widget.RemoteViews
import com.urpay.consumer.R.id
import com.urpay.consumer.R.layout
import com.urpay.consumer.R.string

//orders
const val BASE_DEEPLINK = "urpay://w/f/"
const val REORDER = "${BASE_DEEPLINK}order/"
const val ORDERS = "${BASE_DEEPLINK}orders/false"
const val ORDER_DETAILS = "${BASE_DEEPLINK}order/"

fun getOrderView(context: Context, order: Order, isArabic: Boolean = false): RemoteViews {
    val orderView =
        RemoteViews(context.packageName, layout.order_item)
    with(orderView) {
        setTextViewText(id.order_title, order.getTitle(isArabic))
        setTextViewText(id.order_price, context.getString(string.price, order.price))
        setOnClickPendingIntent(id.re_order_icon, getReorderIntent(context, order))
        setOnClickPendingIntent(id.container, getOrderIntent(context, order))
    }
    return orderView
}


fun getReorderIntent(context: Context, order: Order): PendingIntent {
    val reOrderIntent =
        Intent(Intent.ACTION_VIEW, Uri.parse("$REORDER${order.id}/delivered/reorder"))
    return PendingIntent.getActivity(
        context, 0, reOrderIntent,
        PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
    )
}

fun getOrderIntent(context: Context, order: Order): PendingIntent {
    val reOrderIntent =
        Intent(Intent.ACTION_VIEW, Uri.parse("$ORDER_DETAILS${order.id}/delivered/order"))
    return PendingIntent.getActivity(
        context, 0, reOrderIntent,
        PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
    )
}

fun getOrdersIntent(context: Context): PendingIntent {
    val reOrderIntent =
        Intent(Intent.ACTION_VIEW, Uri.parse(ORDERS))
    return PendingIntent.getActivity(
        context, 0, reOrderIntent,
        PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
    )
}

