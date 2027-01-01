//
//  OrderProvider.swift
//  DWPWidgetExtension
//
//  Created by Ahmed Wahdan on 28/01/2024.
//

import WidgetKit
import SwiftUI

@available(iOS 17, *)
struct OrderProvider: TimelineProvider {
  
  typealias Entry = Order
  
  func placeholder(in context: Context) -> Order {
    return Order(
      date: .now,
      items: [
        OrderItem(item: OrderItemDecode(id: 0, titleEn: "", titleAr: "", imageURL: "", price: 0), image: UIImage(named: "logo_Placeholder")!, title: "", currency: ""),
        OrderItem(item: OrderItemDecode(id: 0, titleEn: "", titleAr: "", imageURL: "", price: 0), image: UIImage(named: "logo_Placeholder")!, title: "", currency: ""),
        OrderItem(item: OrderItemDecode(id: 0, titleEn: "", titleAr: "", imageURL: "", price: 0), image: UIImage(named: "logo_Placeholder")!, title: "", currency: "")
      ]
    )
  }
  
  func getSnapshot(in context: Context, completion: @escaping (Order) -> Void) {
    guard let environment = currentEnvironment() else {
           print("Error: Unable to determine environment")
           return
         }
    
    let userDefaults = UserDefaults.init(suiteName: environment.suiteName)
    if let userDefaults {
      if let savedData = userDefaults.value(forKey: "widgetOrderData") as? String {
        let decoder = JSONDecoder()
        let data = savedData.data(using: .utf8)
        
        if let parsedData = try? decoder.decode(OrdersDecode.self, from: data!) {
          //let nextRefresh = Calendar.current.date(byAdding: .minute, value: 5, to: entryDate)!
          OrdersManager.shared.ordersSnapshot.removeAll()
          parsedData.orders.forEach { item in
            var snapshotImage: UIImage
            
            if context.isPreview && !ImageFetcher.cachedAvailable(urlString: item.imageURL) {
              // Use local sample image as snapshot if cached image not available
              snapshotImage = UIImage(named: "logo_Placeholder")!
            } else {
              // Use cached image as snapshot
              snapshotImage = CustomImageCache.shared.get(forKey: item.imageURL)!
            }
            let languageCode = getCurrentLanguage()
            let isArabic = (languageCode?.contains("ar") ?? false)
            let title = isArabic ? item.titleAr : item.titleEn
            let currency = isArabic ? "ريال" : "SAR"
            OrdersManager.shared.ordersSnapshot.append(OrderItem(item: OrderItemDecode(
              id: item.id,
              titleEn: item.titleEn,
              titleAr: item.titleAr,
              imageURL: item.imageURL,
              price: item.price
            ), image: snapshotImage, title: title, currency: currency)
            )
          }
        }
      } else {
        completion(Order(date: .now, items: []))
      }
    } else {
      completion(Order(date: .now, items: []))
    }
  }
  
  /*
   "{\"orders\":[{\"id\":76829239,\"titleEn\":\"Hummus Brothers - OLAYA (kaykroo)\",\"titleAr\":\"حمص برذرز - العليا (كي كرو)\",\"imageURL\":\"https://s3.eu-west-1.amazonaws.com/new-n-go-staging-assets/2022/09/1664200813--512x512.jpe\",\"price\":18}]}"
   */
  func getTimeline(in context: Context, completion: @escaping (Timeline<Order>) -> ()) {
    guard let environment = currentEnvironment() else {
           print("Error: Unable to determine environment")
           return
         }
    
    let userDefaults = UserDefaults.init(suiteName: environment.suiteName)
    if let userDefaults {
      if let savedData = userDefaults.value(forKey: "widgetOrderData") as? String {
        print("savedData: \(savedData)")
        if let jsonData = savedData.data(using: .utf8) {
          print("jsonData: \(jsonData)")
          do {
            // Decode JSON data into custom struct
            let decoder = JSONDecoder()
            let parsedData = try decoder.decode(OrdersDecode.self, from: jsonData)
            print(parsedData)
            Task {
              let items = try await retrieveOrders(parsedData: parsedData.orders)
              let entry = Order.init(date: .now, items: items)
              let timeline = Timeline(entries: [entry], policy: .atEnd)
              
              completion(timeline)
            }
          } catch {
            print("Error decoding JSON: \(error.localizedDescription)")
          }
        } else {
          print("Failed to convert string to data")
        }
      } else {
        userDefaults.removeObject(forKey: "widgetOrderData")
        let entry = Order(date: .now, items: [])
        let timeline = Timeline(entries: [entry], policy: .atEnd)
        completion(timeline)
      }
    } else {
      let entry = Order(date: .now, items: [])
      let timeline = Timeline(entries: [entry], policy: .atEnd)
      completion(timeline)
    }
  }
  
  enum ImageFetchError: Error {
    case invalidURL
    case invalidImageData
  }
  
  func retrieveOrders(parsedData: [OrderItemDecode]) async throws -> [OrderItem] {
    var ordersInsert: [OrderItem] = []
    for item in parsedData {
      let imageDataResult = try await ImageFetcher.fetchImageData(urlString: item.imageURL)
      let image = UIImage(data: imageDataResult) ?? UIImage(named: "logo_Placeholder")!
      let languageCode = getCurrentLanguage()
      let isArabic = (languageCode?.contains("ar") ?? false)
      let title = isArabic ? item.titleAr : item.titleEn
      let currency = isArabic ? "ريال" : "SAR"
      ordersInsert.append(OrderItem(item: item, image: image, title: title, currency: currency))
    }
    ordersInsert.sort(by: { $0.id < $1.id })
    return ordersInsert
  }
  
}

