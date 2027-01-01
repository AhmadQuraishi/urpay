//
//  ImageFetcher.swift
//  DWP
//
//  Created by Ahmed Wahdan on 18/02/2024.
//

import UIKit
import SwiftUI

@available(iOS 16.2, *)
struct ImageFetcher {

    @State public var image: UIImage? = nil

    enum ImageFetcherError: Error {
        case imageDataCorrupted
    }

    /// Call the Dog API and then download and cache the dog image
    static func fetchImage(urlString: String) async throws -> UIImage {

        let url = URL(string: urlString)!

        if let cachedImage = CustomImageCache.shared.get(forKey: urlString) {
            return cachedImage
        }
        // Download image from URL
        let (imageData, _) = try await URLSession.shared.data(from: url)

        guard let image = UIImage(data: imageData) else {
            throw ImageFetcherError.imageDataCorrupted
        }

        // Cache the downloaded image
        CustomImageCache.shared.insert(image, forKey: urlString)

        return image
    }

    static func fetchImageData(urlString: String) async throws -> Data {

        let url = URL(string: urlString)!

        if let cachedImage = CustomImageCache.shared.get(forKey: urlString) {
            return cachedImage.pngData()!
        }
        // Download image from URL
        let (imageData, _) = try await URLSession.shared.data(from: url)

        guard let image = UIImage(data: imageData) else {
            throw ImageFetcherError.imageDataCorrupted
        }

        // Cache the downloaded image
        CustomImageCache.shared.insert(image, forKey: urlString)

        return imageData
    }

    static func cachedAvailable(urlString: String) -> Bool {

        if CustomImageCache.shared.get(forKey: urlString) != nil {
            return true
        } else {
            return false
        }

    }

  public func getImage(imageURL: String) async {
    do {
      let imageDataResult = try await ImageFetcher.fetchImageData(urlString: imageURL)
      let image = UIImage(data: imageDataResult) ?? UIImage(named: "logo_Placeholder")!
        UserDefaults.standard.setImage(image, forKey: imageURL)
      
    } catch {
      print("Failed to fetch image: \(error)")
      self.image = UIImage(named: "logo_Placeholder")!
    }
  }
}


extension UserDefaults {
    func setImage(_ image: UIImage, forKey key: String) {
        if let data = image.pngData() {
          print("set image")
            self.set(data, forKey: key)
        }
    }
    
    func getImage(forKey key: String) -> UIImage? {
        if let data = self.data(forKey: key) {
          print("get image")
            return UIImage(data: data)
        }
        return nil
    }
}


class CustomImageCache {
  private var cache = NSCache<NSString, UIImage>()
  
  static let shared = CustomImageCache()
  
  private init() {}
  
  func insert(_ image: UIImage, forKey key: String) {
    cache.setObject(image, forKey: key as NSString)
  }
  
  func get(forKey key: String) -> UIImage? {
    return cache.object(forKey: key as NSString)
  }
}

func compressImage(image: UIImage?, to targetSizeInKB: Int) -> Data? {
  let maxSizeInBytes = targetSizeInKB * 1024
  var compressionQuality: CGFloat = 1.0
  
  print("compressionQuality: \(compressionQuality)")
  guard let image = image else {
    return nil
  }
  guard var imageData = image.jpegData(compressionQuality: compressionQuality) else {
    print("jpegData: \(compressionQuality)")
    return nil
  }
  
  while imageData.count > maxSizeInBytes && compressionQuality > 0 {
    compressionQuality -= 0.1
    guard let newImageData = image.jpegData(compressionQuality: compressionQuality) else {
      return nil
    }
    imageData = newImageData
  }
  
  return imageData
}

//// Example usage:
//if let image = UIImage(named: "yourImage") {
//    if let compressedData = compressImage(image: image, to: 2) {
//        // Use compressedData, which should be within or close to 2kb
//    } else {
//        print("Failed to compress image.")
//    }
//}
@available(iOS 13.0, *)
struct NetworkImage: View {
  let url: URL?
  var width: CGFloat = 26
  var height: CGFloat = 26

  var body: some View {
    Group {
      if let url = url, let imageData = try? Data(contentsOf: url),
         let uiImage = UIImage(data: imageData) {
        if let data = uiImage.jpeg(.low), let image = UIImage(data: data) {
          Image(uiImage: image)
            .resizable()
            .scaledToFill()
            .frame(width: width, height: height, alignment: .center)
            .clipped()
        } else {
          Image(uiImage: uiImage)
            .resizable()
            .scaledToFill()
            .frame(width: width, height: height, alignment: .center)
            .clipped()
        }
      }
    }
  }
}

@available(iOS 15.0, *)
struct URLImage: View {
  let url: URL?
  let maxSize: CGSize
  
  @State private var image: UIImage? = nil
  
  var body: some View {
    Group {
      if let image = image {
        Image(uiImage: image)
          .resizable()
          .aspectRatio(contentMode: .fill)
          .frame(maxWidth: maxSize.width, maxHeight: maxSize.height)
          .clipShape(Circle())
      } else {
        Image("storePlaceholder")
          .resizable()
          .aspectRatio(contentMode: .fill)
          .frame(maxWidth: maxSize.width, maxHeight: maxSize.height)
          .clipShape(Circle())
          .onAppear {
            loadImage(from: url)
          }
      }
    }
  }

  
  private func loadImage(from url: URL?) {
    DispatchQueue.global().async {
      if let url {
        if let data = try? Data(contentsOf: url),
           let uiImage = UIImage(data: data) {
          let resizedImage = resizeImage(image: uiImage, targetSize: maxSize)
          DispatchQueue.main.async {
            self.image = resizedImage
          }
        }
      }
    }
  }
}

func resizeImage(image: UIImage, targetSize: CGSize) -> UIImage {
    let size = image.size

    let widthRatio  = targetSize.width  / size.width
    let heightRatio = targetSize.height / size.height

    // Determine the scaling ratio to use
    var newSize: CGSize
    if widthRatio > heightRatio {
        newSize = CGSize(width: size.width * heightRatio, height: size.height * heightRatio)
    } else {
        newSize = CGSize(width: size.width * widthRatio, height: size.height * widthRatio)
    }

    // Resize the image
    UIGraphicsBeginImageContextWithOptions(newSize, false, 0.0)
    image.draw(in: CGRect(origin: .zero, size: newSize))
    let newImage = UIGraphicsGetImageFromCurrentImageContext()
    UIGraphicsEndImageContext()

    return newImage!
}

@available(iOS 13.0, *)
extension Image {
    func centerCropped() -> some View {
        GeometryReader { geo in
            self
            .resizable()
            .scaledToFill()
            .frame(width: geo.size.width, height: geo.size.height)
            .clipped()
        }
    }
}

extension UIImage {
    enum JPEGQuality: CGFloat {
        case lowest  = 0
        case low     = 0.25
        case medium  = 0.5
        case high    = 0.75
        case highest = 1
    }

    /// Returns the data for the specified image in JPEG format.
    /// If the image object’s underlying image data has been purged, calling this function forces that data to be reloaded into memory.
    /// - returns: A data object containing the JPEG data, or nil if there was a problem generating the data. This function may return nil if the image has no data or if the underlying CGImageRef contains data in an unsupported bitmap format.
    func jpeg(_ jpegQuality: JPEGQuality) -> Data? {
        return jpegData(compressionQuality: jpegQuality.rawValue)
    }
}
