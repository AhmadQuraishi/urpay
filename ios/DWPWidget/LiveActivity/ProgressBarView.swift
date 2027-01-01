//
//  ProgressBarView.swift
//  DWP
//
//  Created by Ahmed Wahdan on 18/02/2024.
//

import SwiftUI

@available(iOS 16.2, *)
// Progeress bar View for lock screen
struct ProgressBarView: View {
  let time :Int
  let color: Color
  let label: String
  let completed: Bool
  
  let startDate: Date
  let endDate: Date
  
  var body: some View {
    VStack(spacing: 8) {
      if time == 1 {
        if completed {
          ProgressView(value: 1, total: 1)
          .progressViewStyle(.linear)
          .foregroundColor(color)
          .tint(color)
          .scaleEffect(x: 1.0, y: 2.0)
        } else {
          ProgressView()
            .progressViewStyle(.linear)
            .scaleEffect(x: 1.0, y: 2.0)
        }
      } else if time == 0 {
        ProgressView(value: 1, total: 1)
        .progressViewStyle(.linear)
        .foregroundColor(color)
        .tint(color)
        .scaleEffect(x: 1.0, y: 2.0)
      } else{
        ProgressView(
          timerInterval: startDate...endDate,
          countsDown: false,
          label: { EmptyView() },
          currentValueLabel: { EmptyView() }
        )
        .progressViewStyle(.linear)
        .foregroundColor(color)
        .tint(color)
        .scaleEffect(x: 1.0, y: 2.0)
      }
      
      HStack{
        Image(systemName: color == .cancelColor ? "x.circle.fill" : completed ? "checkmark.circle.fill" : "checkmark.circle")
          .foregroundColor(completed ? color : .white)
          .tint(completed ? color : .white)
        
        Text(label)
          .font(.caption)
          .foregroundColor(completed ? color : .gray)
      }
    }
  }
}

@available(iOS 13.0, *)
struct MyProgress: View {
  @State var isLoading = false
  var body: some View {
    Circle()
      .trim(from: 0, to: 0.7)
      .stroke(Color.green, lineWidth: 5)
      .frame(width: 50, height: 50)
      .rotationEffect(Angle(degrees: isLoading ? 360 : 0))
      .animation(.linear
        .repeatForever(autoreverses: false), value: isLoading)
      .onAppear {
        isLoading = true
      }
  }
}

@available(iOS 16.2, *)
struct ProgressAnimation: View {
    @State private var drawingWidth = false
 
    var body: some View {
        VStack(alignment: .leading) {
            Text("RAM")
                .bold()
 
            ZStack(alignment: .leading) {
                RoundedRectangle(cornerRadius: 3)
                    .fill(Color(.systemGray6))
                RoundedRectangle(cornerRadius: 3)
                    .fill(.indigo.gradient)
                    .frame(width: drawingWidth ? 250 : 0, alignment: .leading)
                    .animation(.easeInOut(duration: 10).repeatForever(autoreverses: false), value: drawingWidth)
            }
            .frame(width: 250, height: 12)
            .onAppear {
                drawingWidth.toggle()
            }
        }
    }
}

func convertStringUTC(utc: String) -> Date {
  let formatter = DateFormatter()
  formatter.dateFormat = "yyyy-MM-dd'T'HH:mm:ss'Z'"
  formatter.timeZone = TimeZone(abbreviation: "UTC")
  
  guard let date = formatter.date(from: utc) else {
    return Date()
  }
  
  // Convert UTC date to local date
  let localFormatter = DateFormatter()
  localFormatter.dateFormat = "yyyy-MM-dd'T'HH:mm:ss'Z'"
  localFormatter.timeZone = TimeZone.current
  
  let localDateString = localFormatter.string(from: date)
  return localFormatter.date(from: localDateString) ?? Date()
}

func convertUnixTime(unix: String) -> Date {
  guard let unixTime = Int(unix) else {
    return Date()
  }
  let date = Date(timeIntervalSince1970: TimeInterval(unixTime))
  return date
}

