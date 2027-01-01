//
//  CachedImageView.swift
//  DWP
//
//  Created by yazan alhusamia on 08/01/2024.
//
import SwiftUI
import Combine

@available(iOS 14.0, *)
struct CachedImageView: View {
    @StateObject private var viewModel = CustomImageViewModel()
    var urlString: String
    
    var body: some View {
        VStack {
            if let image = viewModel.image {
                Image(uiImage: image)
                    .resizable()
                    .aspectRatio(contentMode: .fit)
            } else {
                Image("logo_Placeholder")
                .aspectRatio(contentMode: .fit)
                .frame(width: 16, height: 16)
                .foregroundColor(.white)
                .clipShape(Circle())
            }
        }
        .onAppear {
            viewModel.downloadImage(from: urlString)
        }
    }
}

@available(iOS 13.0, *)
class CustomImageViewModel: ObservableObject {
    @Published var image: UIImage?
    private var cancellables = Set<AnyCancellable>()
    
    func downloadImage(from urlString: String) {
        guard let url = URL(string: urlString) else { return }
        
        if let cachedImage = CustomImageCache.shared.get(forKey: urlString) {
            image = cachedImage
            return
        }
        
        URLSession.shared.dataTaskPublisher(for: url)
            .map { UIImage(data: $0.data) }
            .replaceError(with: nil)
            .receive(on: DispatchQueue.main)
            .sink { [weak self] in
                if let image = $0 {
                    CustomImageCache.shared.insert(image, forKey: urlString)
                    self?.image = image
                }
            }
            .store(in: &cancellables)
    }
}

import SwiftUI

@available(iOS 15, *)
struct ImageView: View {
    @State private var imageData: Data?
    let imageUrlString: String
    
    init(imageUrl: String) {
        self.imageUrlString = imageUrl
    }
    
    var body: some View {
        Group {
            if let imageData = imageData, let uiImage = UIImage(data: imageData) {
                Image(uiImage: uiImage)
                    .resizable()
                    .aspectRatio(contentMode: .fit)
            } else {
                Text("Loading Image...")
                    .padding()
            }
        }
        .task {
          downloadImage()
        }
    }
    
  private func downloadImage() {
      guard let url = URL(string: imageUrlString) else {
          print("Invalid URL")
          return
      }
      
      URLSession.shared.dataTask(with: url) { data, response, error in
          if let error = error {
              print("Error downloading image: \(error.localizedDescription)")
              return
          }
          
          guard let httpResponse = response as? HTTPURLResponse, (200..<300).contains(httpResponse.statusCode) else {
              print("Invalid response")
              return
          }
          
          guard let data = data else {
              print("No image data received")
              return
          }
          
          DispatchQueue.main.async {
              self.imageData = data
          }
      }.resume()
  }

}

//struct ContentView: View {
//    var body: some View {
//        ImageView(imageUrl: "https://via.placeholder.com/150")
//    }
//}
//
//struct ContentView_Previews: PreviewProvider {
//    static var previews: some View {
//        ContentView()
//    }
//}
