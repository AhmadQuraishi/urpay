//
//  DWPWidget.swift
//  DWPWidget
//
//  Created by Emad Abdelrahman on 25/09/2023.
//

import WidgetKit
import SwiftUI
import Intents

@available(iOS 17, *)
struct DWPWidget: Widget {
  let kind: String = "com.urpay.consumer.sit.widget"
  
  var body: some WidgetConfiguration {
    StaticConfiguration(
      kind: kind,
      provider: OrderProvider()) { order in
        ZStack {
          if #available(iOSApplicationExtension 17, *) {
            LastOrderView(order)
          }
        }
        .widgetBackground(Color.tintColor.opacity(0.9))
      }
      .configurationDisplayName("Last orders")
      .description("Displays last orders and other details")
      .supportedFamilies([.systemMedium])
//      .supportedFamilies([.systemSmall, .systemMedium, .systemLarge])
  }
}

@available(iOS 17, *)
#Preview("systemSmall", as: WidgetFamily.systemSmall) {
  DWPWidget()
} timeline: {
  Order(
    date: .now,
    items: [
      OrderItem(item: OrderItemDecode(
        id: 0,
        titleEn: "Store name",
        titleAr: "Ar name",
        imageURL: "",
        price: 100.0),
                image: UIImage(named: "logo_Placeholder")!,
                title: "", currency: "SAR"
      )
    ]
  )
}

@available(iOS 17, *)
#Preview("systemMedium", as: WidgetFamily.systemMedium) {
  DWPWidget()
} timeline: {
  Order(
    date: .now,
    items: [
      OrderItem(item: OrderItemDecode(
        id: 0,
        titleEn: "Store name",
        titleAr: "Ar name",
        imageURL: "",
        price: 100.0), image: UIImage(named: "logo_Placeholder")!,
                title: "", currency: "SAR"),
      OrderItem(item: OrderItemDecode(
        id: 0,
        titleEn: "Store name",
        titleAr: "Ar name",
        imageURL: "",
        price: 100.0), image: UIImage(named: "logo_Placeholder")!,
                title: "", currency: "SAR"),
      OrderItem(item: OrderItemDecode(
        id: 0,
        titleEn: "Store name",
        titleAr: "Ar name",
        imageURL: "",
        price: 100.0), image: UIImage(named: "logo_Placeholder")!,
                title: "", currency: "SAR")
    ]
  )
}

@available(iOS 17, *)
#Preview("systemLarge", as: WidgetFamily.systemLarge) {
  DWPWidget()
} timeline: {
  Order(
    date: .now,
    items: [
      OrderItem(item: OrderItemDecode(
        id: 0,
        titleEn: "Store name",
        titleAr: "Ar name",
        imageURL: "",
        price: 100.0), image: UIImage(named: "logo_Placeholder")!,
                title: "", currency: "SAR"),
      OrderItem(item: OrderItemDecode(
        id: 0,
        titleEn: "Store name",
        titleAr: "Ar name",
        imageURL: "",
        price: 100.0), image: UIImage(named: "logo_Placeholder")!,
                title: "", currency: "SAR"),
      OrderItem(item: OrderItemDecode(
        id: 0,
        titleEn: "Store name",
        titleAr: "Ar name",
        imageURL: "",
        price: 100.0), image: UIImage(named: "logo_Placeholder")!,
                title: "", currency: "SAR")
    ]
  )
}

extension View {
  func widgetBackground(_ backgroundView: some View) -> some View {
    
    if #available(iOSApplicationExtension 17.0, *) {
      return containerBackground(for: .widget) {
        backgroundView
      }
    } else {
      return background(backgroundView)
    }
  }
}
