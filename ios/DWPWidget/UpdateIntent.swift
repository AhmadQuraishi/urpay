//
//  UpdateIntent.swift
//  DWP
//
//  Created by Ahmed Wahdan on 01/02/2024.
//

import AppIntents

@available(iOS 16.2, *)
struct UpdateIntent: AppIntent {
  
  static var title: LocalizedStringResource = "Repeat Last Coffee"
  
  init(){}
  
  func perform() async throws -> some IntentResult {
      OrdersManager.shared.repeatLastOrder()
      //WidgetCenter.shared.reloadAllTimelines()
      return .result()
  }
  
}
