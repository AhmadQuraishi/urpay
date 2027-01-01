//
//  OrderAttributes.swift
//  DWP
//
//  Created by Ahmed Wahdan on 25/01/2024.
//

import ActivityKit
import SwiftUI

struct OrderAttributes: ActivityAttributes {
  public struct ContentState: Codable, Hashable {
    // Dynamic stateful properties about your activity go here!
    let current_status: String
    let old_status: String
    let message: String
    let startDate: String
    let endDate: String
  }
  
  // Fixed non-changing properties about your activity go here!
  var name: String
  var iconUrl: String
}

public struct StoredImage: Codable {  // <-- here
  let image: Data?
}

/*
{
    "aps": {
        "timestamp": 1707640779,
        "event": "update",
        "content-state": {
            "old_status": "Pending",
            "current_status": "Accepted",
            "message": "The restaurant preparing your order",
            "startDate": "2024-02-11T08:41:39Z",
            "endDate": "2024-02-11T08:43:39Z";
        }
    }
}
*/
