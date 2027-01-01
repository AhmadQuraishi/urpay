//
//  OrderItem.swift
//  DWPWidgetExtension
//
//  Created by Ahmed Wahdan on 28/01/2024.
//

import WidgetKit
import SwiftUI
import Combine

@available(iOS 14, *)
struct Order: TimelineEntry {
  var date: Date
  var items: [OrderItem]
}

@available(iOS 14, *)
struct OrdersDecode: Codable {
  var orders: [OrderItemDecode]
}

@available(iOS 14, *)
struct OrderItem {
  let id: Int
  var imageURL: String
  let titleEn: String
  let titleAr: String
  let price: String
  let image: UIImage
  var title: String
  var currency: String
  
  init(item: OrderItemDecode, image: UIImage, title: String, currency: String) {
    id = item.id == 0 ? 0 : item.id
    imageURL = item.imageURL
    titleEn = item.titleEn
    titleAr = item.titleAr
    price = item.price == 0 ? "" : "\(item.price) \(currency)"
    self.image = image
    self.title = title
    self.currency = currency
  }
}

@available(iOS 14, *)
struct OrderItemDecode: Codable {
  var id: Int
  var titleEn: String
  var titleAr: String
  var imageURL: String
  var price: Double
}
