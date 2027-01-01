//
//  EntryView.swift
//  DWPWidgetExtension
//
//  Created by Ahmed Wahdan on 07/02/2024.
//

import SwiftUI

@available(iOS 15, *)
struct EntryView: View {
    @State var image: UIImage? = nil

    var body: some View {
        HStack(spacing: 0) {
            if let image = image {
                Image(uiImage: image)
                    .resizable()
                    .scaledToFill()
                    .frame(minWidth: 0, maxWidth: .infinity)
                    .clipped()
            } 
        }
        .task {
            do {
                let url = URL(string: "https://miro.medium.com/max/3840/0*TLqp5Uwavd-U_xrs.jpg")!
                let (data, _) = try await URLSession.shared.data(from: url)
                 image = UIImage(data: data)
            } catch {
                print ("Error downloading file")
            }
        }
    }
}

//struct EntryView_Previews: PreviewProvider {
//    static var previews: some View {
//        EntryView()
//    }
//}
