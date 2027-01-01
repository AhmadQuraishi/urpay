//
//  MessageView.swift
//  DWP
//
//  Created by Ahmed Wahdan on 25/01/2024.
//

import SwiftUI

// Message View
@available(iOS 15.0, *)
struct MessageView: View {
  enum Size {
    case regular, headline
  }
  
  let status: String
  let size: Size
  
  let message: String
  
  var body: some View {
    Text(message)
      .font(size == .headline ? .headline : .system(size: 14))
      .foregroundStyle(.white)
  }
}
