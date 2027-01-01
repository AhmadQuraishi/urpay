//
//  CustomLinearProgressViewStyle.swift
//  DWP
//
//  Created by Ahmed Wahdan on 22/01/2024.
//

import SwiftUI

struct CustomLinearProgressViewStyle: ProgressViewStyle {
    let tint: Color
    let height: CGFloat
    let width: CGFloat
    
    init(
        tint: Color = Color("tintColor"),
        height: CGFloat = 8,
        width: CGFloat = 100
    ) {
        self.tint = tint
        self.height = height
        self.width = width
    }
    
    func makeBody(configuration: Configuration) -> some View {
        ZStack(alignment: .leading) {
            RoundedRectangle(cornerRadius: 4)
                .fill(.gray.opacity(0.2))
            RoundedRectangle(cornerRadius: 4)
                .fill(tint)
                .frame(width: CGFloat(configuration.fractionCompleted ?? 0) * width)
        }
        .frame(width: width, height: height)
    }
}

