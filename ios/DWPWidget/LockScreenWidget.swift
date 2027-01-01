//
//  LockScreenWidget.swift
//  DWP
//
//  Created by Ahmed Wahdan on 24/11/2024.
//

import WidgetKit
import SwiftUI

@available(iOS 16, *)
struct LockScreenWidgetEntryView: View {
  var entry: LockScreenProvider.Entry
  
  var body: some View {
    ZStack {
      Image("lockScreenLogo")
        .resizable()
        .scaledToFit()
        .frame(width: 38, height: 38)
        .padding(8)
    }
  }
}

@available(iOS 16, *)
struct LockScreenWidget: Widget {
  let kind: String = "LockScreenWidget"
  
  var body: some WidgetConfiguration {
    StaticConfiguration(kind: kind, provider: LockScreenProvider()) { entry in
      if #available(iOS 17.0, *) {
        LockScreenWidgetEntryView(entry: entry)
          .containerBackground(.fill.tertiary, for: .widget)
          .cornerRadius(20)
      } else {
        LockScreenWidgetEntryView(entry: entry)
          .background(Color.gray.opacity(0.2))
          .cornerRadius(20)
      }
    }
    .configurationDisplayName("Urpay Widget")
    .description("Quick access to Urpay App")
    .supportedFamilies([.accessoryCircular])
  }
}

@available(iOS 17.0, *)
#Preview(as: .accessoryCircular) {
  LockScreenWidget()
} timeline: {
  SimpleEntry(date: .now)
  SimpleEntry(date: .now)
}

@available(iOS 17.0, *)
#Preview(as: .accessoryRectangular) {
  LockScreenWidget()
} timeline: {
  SimpleEntry(date: .now)
  SimpleEntry(date: .now)
}

@available(iOS 17.0, *)
#Preview(as: .accessoryInline) {
  LockScreenWidget()
} timeline: {
  SimpleEntry(date: .now)
  SimpleEntry(date: .now)
}
