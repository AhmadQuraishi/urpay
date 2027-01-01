//
//  CustomProgressBarView.swift
//  DWP
//
//  Created by Ahmed Wahdan on 25/01/2024.
//

import SwiftUI

// Progeress bar circle View for dynamic Island
@available(iOS 16.0, *)
struct ProgressBarCircleView: View {
  let color: Color
  let time :Int
  
  let startDate: Date
  let endDate: Date
  
  var body: some View {
    ProgressView(
      timerInterval: startDate...endDate,
      countsDown: false,
      label: { EmptyView() },
      currentValueLabel: { EmptyView() }
    )
    .progressViewStyle(.circular)
    .foregroundColor(color)
    .tint(color)
  }
  
}
// Progeress bar linear View for dynamic Island
@available(iOS 16.0, *)
struct ProgressBarLinearView: View {
  let color: Color
  let time :Int
  
  let startDate: Date
  let endDate: Date
  
  var body: some View {
    ProgressView(
      timerInterval: startDate...endDate,
      countsDown: false,
      label: { EmptyView() },
      currentValueLabel: { EmptyView() }
    )
    .progressViewStyle(.linear)
    .foregroundColor(color)
    .tint(color)
    .padding()
  }
  
}
