//
//  ImageOverlayProgressView.swift
//  DWP
//
//  Created by Ahmed Wahdan on 25/01/2024.
//

import SwiftUI
import WidgetKit

@available(iOS 16.2, *)
struct ImageOverlayProgressView: View {
 
  var context: ActivityViewContext<OrderAttributes>
  
  var body: some View {
    let isCancelled: Bool = (context.state.current_status == "Cancelled" || context.state.current_status == "TimedOut" || context.state.current_status == "Rejected") ? true : false
    if context.state.current_status == "Pending" {
      ProgressBarCircleView(
        color: isCancelled ? .cancelColor : .awaitingColor,
        time: isCancelled ? 0 : 1*60,
        startDate: Date(),
        endDate: Date().addingTimeInterval(5 * 60)
      )
      .overlay() {
          Image("logo_dynamicIsland")
              .resizable()
              .scaledToFit()
              .frame(width: 14, height: 14)
      }
    } else if context.state.current_status == "Accepted" {
      ProgressBarCircleView(
        color: isCancelled ? .cancelColor : .acceptedColor,
        time:isCancelled ? 0 : 1*60,
        startDate: convertStringUTC(utc: context.state.startDate),
        endDate: convertStringUTC(utc: context.state.endDate)
      )
      .overlay() {
          Image("logo_dynamicIsland")
              .resizable()
              .scaledToFit()
              .frame(width: 14, height: 14)
      }
    } else if context.state.current_status == "Preparing" {
      ProgressBarCircleView(
        color: isCancelled ? .cancelColor : .preparingColor,
        time: isCancelled ? 0 : 1*60,
        startDate: convertStringUTC(utc: context.state.startDate),
        endDate: convertStringUTC(utc: context.state.endDate)
      )
      .overlay() {
        Image("logo_dynamicIsland")
          .resizable()
          .scaledToFit()
          .frame(width: 14, height: 14)
      }
    }
  }
  
}
