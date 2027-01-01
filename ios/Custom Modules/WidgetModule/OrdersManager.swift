//
//  OrdersManager.swift
//  DWP
//
//  Created by Ahmed Wahdan on 31/01/2024.
//

import WidgetKit
import SwiftUI

@available(iOS 14, *)
@objc public class OrdersManager: NSObject {
  
  static let shared = OrdersManager()
  private(set) var orders = [OrderItem]()
  
  var ordersInsert = [OrderItem]()
  
  var ordersSnapshot = [OrderItem]()
  
  
  func add(_ order: OrderItem) throws {
    for _ in 1...3 {
      orders.append(order)
    }
  }
  
  func repeatLastOrder() {
    if let lastOrder = orders.last {
      orders.append(lastOrder)
    } else {
      addRandomOrder()
    }
  }
  
  func addRandomOrder() {
    try? add(OrderItem(
      item: OrderItemDecode(
        id: 0,
        titleEn: "Store name",
        titleAr: "Ar name",
        imageURL: "",
        price: 100.0), image: UIImage(named: "logo_Placeholder")!,
      title: "", currency: "SAR"
    ))
  }
  
  @objc public func setOrders(orders: String) {
    
  }
  
  @objc public func updateOrders(order: String) {
    
    // Convert order string to data
    guard let lastOrderData = order.data(using: .utf8) else {
      print("Failed to convert order to data")
      return
    }
    
    // Decode last order
    let decoder = JSONDecoder()
    do {
      let lastOrder = try decoder.decode(OrderItemDecode.self, from: lastOrderData)
      
      // Retrieve orders from UserDefaults
      var parsedData = self.retrieveOrdersFromUserDefaults()
      
      // Ensure parsedData.count is within the expected range
      if parsedData.count >= 3 {
        parsedData.removeFirst()
        print("parsedDataRemove: \(parsedData)")
      }
      
      // Check if the lastOrder.id is already present in parsedData
      if !parsedData.contains(where: { $0.id == lastOrder.id }) {
        // Append last order to parsedData
        print("parsedDataAfter: \(parsedData)")
        parsedData.append(lastOrder)
      }
      
      parsedData.sort(by: { $0.id < $1.id })
      print("updateOrders: \(parsedData)")
      // Save updated orders to UserDefaults
      
      saveOrdersToUserDefaults(orders: OrdersDecode(orders: parsedData))
    } catch {
      print("Error decoding order:", error)
    }
  }
  
  // Function to save orders to UserDefaults
  func saveOrdersToUserDefaults(orders: OrdersDecode) {
    guard let environment = currentEnvironment() else {
      print("Error: Unable to determine environment")
      return
    }
    // Access UserDefaults
    guard let userDefaults = UserDefaults(suiteName: environment.suiteName) else {
      print("Failed to access UserDefaults")
      return
    }
    
    // Encode orders and save to UserDefaults
    do {
      let encoder = JSONEncoder()
      let data = try encoder.encode(orders)
      if let jsonString = String(data: data, encoding: .utf8) {
        print("jsonString: \(jsonString)")
        userDefaults.set(jsonString, forKey: "widgetOrderData")
        reloadTimelineProvider()
      } else {
        print("Failed to convert JSON data to string")
      }
    } catch {
      print("Error encoding orders:", error)
    }
  }
  
  func retrieveOrdersFromUserDefaults() -> [OrderItemDecode] {
    // Access UserDefaults
    guard let environment = currentEnvironment() else {
      print("Error: Unable to determine environment")
      return[]
    }
    
    if let userDefaults = UserDefaults(suiteName: environment.suiteName),
       let savedData = userDefaults.value(forKey: "widgetOrderData") as? String,
       let data = savedData.data(using: .utf8) {
      // Decode orders from saved data
      let decoder = JSONDecoder()
      if let parsedData = try? decoder.decode(OrdersDecode.self, from: data) {
        var orders = parsedData.orders
        print("retrieveOrders: \(parsedData.orders)")
        orders.sort(by: { $0.id < $1.id }) // Sort the array in place
        return orders // Return the sorted array
      } else {
        print("Failed to parse data")
      }
    } else {
      print("Failed to retrieve data from UserDefaults")
    }
    return []
  }
  
  // Call this function to reload the data in the TimelineProvider
  @objc public func reloadTimelineProvider() {
    // Call the reloadTimelines method of WidgetCenter
    let languageCode = getCurrentLanguage()
    print("Device language code: \(languageCode ?? "aren")")
    
    WidgetCenter.shared.reloadTimelines(ofKind: "com.urpay.consumer.sit.widget")
  }
  
  
}
