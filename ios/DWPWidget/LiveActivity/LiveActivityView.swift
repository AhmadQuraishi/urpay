//
//  LiveActivityView.swift
//  DWPWidgetExtension
//
//  Created by Ahmed Wahdan on 25/01/2024.
//

import SwiftUI
import WidgetKit
import Kingfisher

@available(iOS 16.2, *)
struct LiveActivityView: View {
  
  var context: ActivityViewContext<OrderAttributes>
  
  @State var image: UIImage? = nil
  
  var body: some View {
    
    VStack(spacing: 0) {
      // First Section
      VStack(spacing: 8){
        HStack(){
          HStack(spacing: 8) {
            let url = URL(string: context.attributes.iconUrl)
            KFImage.url(url)
              .resizing(referenceSize: .init(width: 24, height: 24), mode: .aspectFill)
              .placeholder {
                Image("storePlaceholder")
                  .resizable()
                  .aspectRatio(contentMode: .fill)
                  .frame(width: 24, height: 24)
                  .clipShape(Circle())
              }
              .loadDiskFileSynchronously()
              .cacheMemoryOnly()
              .frame(width: 24, height: 24, alignment: .center)
              .clipShape(.circle)

//            URLImage(
//              url: url,
//              maxSize: CGSize(width: 24, height: 24)
//            )
            
            Text(context.attributes.name)
              .font(.headline)
              .foregroundColor(Color.white.opacity(0.6))
            Spacer()
          }
          
          Image("AppIcon")
            .frame(width: 50, height: 16)
        }
        
        HStack{
          MessageView(
            status: context.state.current_status,
            size: .headline,
            message: context.state.message
          )
          Spacer()
        }
      }
      .padding()
      .background(Color.tintColor)
      
      // Second Section
      VStack(spacing: 0) {
        HStack(spacing: 8) {
          let isCancelled: Bool = (context.state.current_status == "Cancelled" || context.state.current_status == "TimedOut" || context.state.current_status == "Rejected") ? true : false
          
          if context.state.current_status == "Cancelled" {
            ProgressBarView(
              time: 0,
              color: .cancelColor,
              label: "Cancelled",
              completed: true,
              startDate: Date(),
              endDate: Date().addingTimeInterval(5 * 60)
            )
          } else if context.state.current_status == "TimedOut" {
            ProgressBarView(
              time: 0,
              color: .cancelColor,
              label: "TimedOut",
              completed: true,
              startDate: Date(),
              endDate: Date().addingTimeInterval(5 * 60)
            )
          } else if context.state.current_status == "Rejected" {
            ProgressBarView(
              time: 0,
              color: .cancelColor,
              label: "Rejected",
              completed: true,
              startDate: Date(),
              endDate: Date().addingTimeInterval(5 * 60)
            )
          } else {
            if context.state.current_status == "Pending" {
              ProgressBarView(
                time: isCancelled ? 0 : 1*60,
                color: isCancelled ? .cancelColor : .awaitingColor,
                label: "Awaiting",
                completed: true,
                startDate: Date(),
                endDate: Date().addingTimeInterval(5 * 60)
              )
              
              ProgressBarView(
                time: 1,
                color: .acceptedColor,
                label: "Accepted",
                completed: false,
                startDate: convertStringUTC(utc: context.state.startDate),
                endDate: convertStringUTC(utc: context.state.endDate)
              )
              ProgressBarView(
                time: 1,
                color: .preparingColor,
                label: "Preparing",
                completed: false,
                startDate: convertStringUTC(utc: context.state.startDate),
                endDate: convertStringUTC(utc: context.state.endDate)
              )
            } else if context.state.current_status == "Accepted" {
              ProgressBarView(
                time: 1,
                color: .awaitingColor,
                label: "Awaiting",
                completed: true,
                startDate: convertStringUTC(utc: context.state.startDate),
                endDate: convertStringUTC(utc: context.state.endDate)
              )
              
              ProgressBarView(
                time: isCancelled ? 0 : 1*60,
                color: isCancelled ? .cancelColor : .acceptedColor,
                label: "Accepted",
                completed: true,
                startDate: convertStringUTC(utc: context.state.startDate),
                endDate: convertStringUTC(utc: context.state.endDate)
              )
              
              ProgressBarView(
                time: 1,
                color: .preparingColor,
                label: "Preparing",
                completed: false,
                startDate: convertStringUTC(utc: context.state.startDate),
                endDate: convertStringUTC(utc: context.state.endDate)
              )
            } else if context.state.current_status == "Preparing" {
              ProgressBarView(
                time: 1,
                color: .awaitingColor,
                label: "Awaiting",
                completed: true,
                startDate: convertStringUTC(utc: context.state.startDate),
                endDate: convertStringUTC(utc: context.state.endDate)
              )
              
              ProgressBarView(
                time: 1,
                color: .acceptedColor,
                label: "Accepted",
                completed: true,
                startDate: convertStringUTC(utc: context.state.startDate),
                endDate: convertStringUTC(utc: context.state.endDate)
              )
              if convertStringUTC(utc: context.state.startDate) == convertStringUTC(utc: context.state.endDate) {
                ProgressBarView(
                  time: 1,
                  color: .preparingColor,
                  label: "Preparing",
                  completed: true,
                  startDate: convertStringUTC(utc: context.state.startDate),
                  endDate: convertStringUTC(utc: context.state.endDate)
                )
              } else {
                ProgressBarView(
                  time: isCancelled ? 0 : 1*60 ,
                  color: isCancelled ? .cancelColor : .preparingColor,
                  label: "Preparing",
                  completed: true,
                  startDate: convertStringUTC(utc: context.state.startDate),
                  endDate: convertStringUTC(utc: context.state.endDate)
                )
              }
              
            }
          }
        }
        .padding()
        .background(Color.white)
      }
    }
  }
  
  private func fetchImage() {
    Task {
      guard let image = try? await ImageFetcher.fetchImage(
        urlString: context.attributes.iconUrl
      ) else {
        return
      }
      DispatchQueue.main.async {
        self.image = image
      }
    }
  }
  
  
}

func downloadingImage(from url: URL) async throws -> URL? {
  
  guard var destination = FileManager.default.containerURL(
    forSecurityApplicationGroupIdentifier: "group.urpay.consumer.sit"
  ) else { return nil }
  
  destination = destination.appendingPathComponent(url.lastPathComponent)
  
  if #available(iOS 16.0, *) {
    guard !FileManager.default.fileExists(atPath: destination.path()) else {
      print("No need to download \(url.lastPathComponent) as it already exists.")
      return destination
    }
  } else {
    // Fallback on earlier versions
  }
  
  if #available(iOS 15.0, *) {
    let (source, _) = try await URLSession.shared.download(from: url)
    try FileManager.default.moveItem(at: source, to: destination)
    print("Done downloading \(url.lastPathComponent)!")
    return destination
  } else {
    return nil
  }
}

