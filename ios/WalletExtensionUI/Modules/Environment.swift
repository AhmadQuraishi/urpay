//
//  Environment.swift
//  DWP
//
//  Created by Ahmed Wahdan on 23/06/2024.
//

import Foundation

// Enum to define different environments
enum Environment: String {
  case consumer = "com.urpay.consumer"
  case consumerSIT = "com.urpay.consumer.sit"
  case consumerUIExtension = "com.urpay.consumer.IssuerUIExtension"
  case consumerNonUIExtension = "com.urpay.consumer.IssuerNonUIExtension"
  case consumerSITUIExtension = "com.urpay.consumer.sit.IssuerUIExtension"
  case consumerSITNonUIExtension = "com.urpay.consumer.sit.IssuerNonUIExtension"
  case consumerSITWidget = "com.urpay.consumer.sit.widget"
  case consumerWidget = "com.urpay.consumer.widget"
  
  var accessGroup: String {
    switch self {
    case .consumer, .consumerUIExtension, .consumerNonUIExtension, .consumerWidget:
      return "group.urpay.consumer"
    case .consumerSIT, .consumerSITUIExtension, .consumerSITNonUIExtension, .consumerSITWidget:
      return "group.urpay.consumer.sit"
    }
  }
  
  var suiteName: String {
    switch self {
    case .consumer, .consumerUIExtension, .consumerNonUIExtension, .consumerWidget:
      return "group.urpay.consumer"
    case .consumerSIT, .consumerSITUIExtension, .consumerSITNonUIExtension, .consumerSITWidget:
      return "group.urpay.consumer.sit"
    }
  }
}

// Function to get the current environment based on the bundle identifier
func currentEnvironment() -> Environment? {
  guard let bundleIdentifier = Bundle.main.bundleIdentifier else {
    print("Error: Unable to retrieve bundle identifier")
    return nil
  }
  
  return Environment(rawValue: bundleIdentifier)
}

