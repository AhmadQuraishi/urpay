//
//  EventEmitter.swift
//  DWP
//
//  Created by Ahmed Wahdan on 30/01/2024.
//

import React

@objc(EventEmitter)
open class EventEmitter: RCTEventEmitter {

  public static var emitter: RCTEventEmitter!

  override init() {
    super.init()
    EventEmitter.emitter = self
  }

  open override func supportedEvents() -> [String] {
    ["onReceiveToken", "onBoxTapped"]      // etc.
  }
}
