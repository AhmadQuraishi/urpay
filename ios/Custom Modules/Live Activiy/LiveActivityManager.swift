//
//  LiveActivityManager.swift
//  DWP
//
//  Created by Emad Abdelrahman on 25/09/2023.
//

import Foundation
import SwiftUI
import ActivityKit

@available(iOS 16.2, *)
@objc public class LiveActivityManager: NSObject {
  
  func contentState(_ status: String, message: String) -> OrderAttributes.ContentState?  {
    if let orderStatus = OrderStatus(rawValue: status) {
      print("orderStatus: \(orderStatus)")
      let utcISODateFormatter = ISO8601DateFormatter()
      let contentState = OrderAttributes.ContentState(
        current_status: status,
        old_status: "",
        message: message,
        startDate: utcISODateFormatter.string(from: Date()),
        endDate: utcISODateFormatter.string(from: Date() + (15*60))
      )
      
      return contentState
    }
    return nil
  }
  
  @objc public func startWithCompletion(name: String, iconUrl: String, status: String, message: String, completion: @escaping (String?, Error?) -> Void) {
    Task {
      do {
        let token = try await start(name: name, iconUrl: iconUrl, status: status, message: message)
        print("Token received: \(token)")
        completion(token, nil)
      } catch {
        // General error handling if anything throws within the task group and isn't managed
        print("Token received errot: \(error)")
        completion(nil, error)
      }
    }
  }
  
  @objc public func start(name: String, iconUrl: String, status: String, message: String) async throws -> String {
    guard self.areActivitiesEnabled() else {
      print("areActivitiesEnabled: \(self.areActivitiesEnabled())")
      throw NSError(domain: "ActivitiesNotEnabled", code: 1, userInfo: nil)
    }
    
    guard let content = contentState(status, message: message) else {
      print("start content equal nil")
      throw NSError(domain: "ContentUnavailable", code: 2, userInfo: nil)
    }
    
    let attributes = OrderAttributes(name: name, iconUrl: iconUrl)
    let deliveryActivity = try Activity<OrderAttributes>.request(
      attributes: attributes,
      content: .init(state: content, staleDate: nil),
      pushType: .token
    )
    
    return try await withThrowingTaskGroup(of: String?.self) { group in
      let timeoutTask = Task {
        try await Task.sleep(nanoseconds: 10 * 1_000_000_000) // 10 seconds
        throw NSError(domain: "TokenTimeout", code: 3, userInfo: nil)
      }
      
      group.addTask {
        for await pushToken in deliveryActivity.pushTokenUpdates {
          let tokenString = pushToken.reduce("") { $0 + String(format: "%02x", $1) }
          timeoutTask.cancel()
          return tokenString
        }
        return nil
      }
      
      if let token = try await group.next() {
        return token ?? ""
      }
      
      throw NSError(domain: "TokenTimeout", code: 3, userInfo: nil)
    }
  }
  
  
  
  @objc public func update(status: String,isCancelled:Bool) {
    guard let content = contentState(status, message: "⌛️Waiting for store acceptance..") else {
      print("update content equal nil")
      return
    }
    
    Task {
      for activity in Activity<OrderAttributes>.activities{
        await activity.update(ActivityContent(state: content, staleDate: Date.now + 15))
      }
    }
  }
  
  
  @objc public func end(status: String = "end"){
    guard let content = contentState(status, message: "⌛️Waiting for store acceptance..") else {
      print("end content equal nil")
      return
    }
    
    Task {
      for activity in Activity<OrderAttributes>.activities{
        await activity.end(.init(state: content, staleDate: nil), dismissalPolicy: .immediate)
      }
      
      print("Cancel Live Activity")
    }
  }
  
  @objc public func areActivitiesEnabled() -> Bool{
    return ActivityAuthorizationInfo().areActivitiesEnabled
  }
  
  
}
