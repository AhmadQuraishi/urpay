//
//  DWPWidgetLiveActivity.swift
//  DWPWidget
//
//  Created by Emad Abdelrahman on 25/09/2023.
//

import ActivityKit
import WidgetKit
import SwiftUI

@available(iOS 16.2, *)
struct DWPWidgetLiveActivity: Widget {

  var body: some WidgetConfiguration {
    ActivityConfiguration(for: OrderAttributes.self) {  context in
      LiveActivityView(context: context)
    } dynamicIsland: { context in
      DynamicIsland {
        let isCancelled: Bool = (context.state.current_status == "Cancelled" || context.state.current_status == "TimedOut" || context.state.current_status == "Rejected") ? true : false
        DynamicIslandExpandedRegion(.leading) {
          Image("logo_dynamicIsland")
            .frame(width: 20, height: 20)
            .padding([.top, .leading], 10)
        }
        DynamicIslandExpandedRegion(.center) {
          VStack(alignment: .leading,spacing:4){
            VStack(alignment: .leading, spacing: 5) {
              Text("\(context.attributes.name)")
                .font(.system(size: 11, weight: .regular))
              
              MessageView(status: context.state.current_status, size: .regular, message: context.state.message)
            }
          }
          
        }
        DynamicIslandExpandedRegion(.bottom) {
          if context.state.current_status == "Pending" {
            ProgressBarLinearView(
              color: isCancelled ? .cancelColor : .awaitingColor,
              time: isCancelled ? 0 : 1*60,
              startDate: Date(),
              endDate: Date().addingTimeInterval(5 * 60)
            )
            .scaleEffect(x: 1.0, y: 2.0)
            
          } else if context.state.current_status == "Accepted" {
            ProgressBarLinearView(
              color: isCancelled ? .cancelColor : .acceptedColor,
              time: isCancelled ? 0 : 1*60,
              startDate: convertStringUTC(utc: context.state.startDate),
              endDate: convertStringUTC(utc: context.state.endDate)
            )
            .scaleEffect(x: 1.0, y: 2.0)
            
          } else if context.state.current_status == "Preparing" {
            ProgressBarLinearView(
              color: isCancelled ? .cancelColor :.preparingColor,
              time: isCancelled ? 0 : 1*60,
              startDate: convertStringUTC(utc: context.state.startDate),
              endDate: convertStringUTC(utc: context.state.endDate)
            )
            .scaleEffect(x: 1.0, y: 2.0)
            
          }
        }
      } compactLeading: {
        Image("logo_dynamicIsland")
          .frame(width: 20, height: 20)
          .padding([.leading], 5)
      } compactTrailing: {
        let isCancelled: Bool = (context.state.current_status == "Cancelled" || context.state.current_status == "TimedOut" || context.state.current_status == "Rejected") ? true : false
        if context.state.current_status == "Pending" {
          ProgressBarCircleView(
            color: isCancelled ? .cancelColor : .awaitingColor,
            time: isCancelled ? 0 : 1*60,
            startDate: Date(),
            endDate: Date().addingTimeInterval(5 * 60)
          )
          
        } else if context.state.current_status == "Accepted" {
          ProgressBarCircleView(
            color: isCancelled ? .cancelColor : .acceptedColor,
            time:isCancelled ? 0 : 1*60,
            startDate: convertStringUTC(utc: context.state.startDate),
            endDate: convertStringUTC(utc: context.state.endDate)
          )
        } else if context.state.current_status == "Preparing" {
          ProgressBarCircleView(
            color: isCancelled ? .cancelColor : .preparingColor,
            time: isCancelled ? 0 : 1*60,
            startDate: convertStringUTC(utc: context.state.startDate),
            endDate: convertStringUTC(utc: context.state.endDate)
          )
        }
      } minimal: {
        ImageOverlayProgressView(context: context)
      }
      .keylineTint(Color.red)
    }
  }
}

@available(iOS 16.2, *)
struct DWPWidgetLiveActivity_Previews: PreviewProvider {
  static let attributes = OrderAttributes(name: "Me", iconUrl: "")
  static let utcISODateFormatter = ISO8601DateFormatter()
  static let contentState = OrderAttributes.ContentState(
    current_status: "Accepted", old_status: "Pending",
    message: "pending pending pending",
    startDate: utcISODateFormatter.string(from: Date()),
    endDate: utcISODateFormatter.string(from: Date() + 60)
  )
  
  static var previews: some View {
    
    attributes
      .previewContext(contentState, viewKind: .dynamicIsland(.compact))
      .previewDisplayName("Island Compact")
    attributes
      .previewContext(contentState, viewKind: .dynamicIsland(.expanded))
      .previewDisplayName("Island Expanded")
    attributes
      .previewContext(contentState, viewKind: .dynamicIsland(.minimal))
      .previewDisplayName("Minimal")
    attributes
      .previewContext(contentState, viewKind: .content)
      .previewDisplayName("Notification")
  }
  
}
