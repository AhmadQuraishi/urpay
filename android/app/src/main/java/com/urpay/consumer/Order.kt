package com.urpay.consumer

data class Order(
    val id: String,
    val titleAr: String,
    val titleEn:String,
    val price: String,
    val imageURL: String
){
    fun getTitle(isArabic:Boolean) = if (isArabic) titleAr else titleEn
}