//
//  LastOrderView.swift
//  DWPWidgetExtension
//
//  Created by Ahmed Wahdan on 29/01/2024.
//

import SwiftUI
import Kingfisher

@available(iOS 17, *)
struct LastOrderView: View {
  let order: Order
  let bundleIdentifier = "urpay"

  private var listLength: Int { 3 }

  init(_ order: Order) {
    self.order = order
  }

  var body: some View {
    let languageCode = getCurrentLanguage()
    let isArabic = (languageCode?.contains("ar") ?? false)
    ZStack {
      VStack(spacing: 16) {
        HStack(alignment: .center) {
          Text("Last Order")
            .font(.system(size: 14, weight: .regular))
            .foregroundStyle(.white)
          Spacer()
          Image("LOGO")
            .resizable()
            .frame(width: 46, height: 14)
            .scaledToFit()
        }
        if order.items.isEmpty {
          HStack(spacing: 8) {
            RoundedRectangle(cornerRadius: 8, style: .continuous)
              .fill(Color.white.opacity(0.1))
            RoundedRectangle(cornerRadius: 8, style: .continuous)
              .fill(Color.white.opacity(0.1))
            RoundedRectangle(cornerRadius: 8, style: .continuous)
              .fill(Color.white.opacity(0.1))
          }.padding(.all, 0)
            .widgetURL(URL(string: "\(bundleIdentifier)://NGOFoodPickUp/orders/false")!)
        } else {

          HStack(spacing: 8) {
            let items = order.items
            HStack {
              RoundedRectangle(cornerRadius: 8, style: .continuous)
                .fill(Color.white.opacity(0.1))
                .overlay {
                  if items.count >= 1 {
                    let order = items[0]
                    Link(destination: URL(string: "\(bundleIdentifier)://NGOFoodPickUp/order/\(order.id)/delivered/order")!) {
                      VStack(alignment: isArabic ? .trailing : .leading, spacing: 6) {

                        HStack {
                          Image(uiImage: order.image)
                            .resizable()
                            .frame(width: 26, height: 35)
                            .imageScale(.small)
                            .cornerRadius(4)
                          Spacer()
                          Link(destination: URL(string: "\(bundleIdentifier)://NGOFoodPickUp/order/\(order.id)/delivered/reorder")!) {
                            Button {
                              print("Clicked")
                            } label: {
                              Image("ic_reOrder")
                                .resizable()
                                .scaledToFill()
                                .frame(width: 28, height: 28)
                            }

                          }
                          .frame(width: 28, height: 28)
                          .padding(.trailing, 8)
                        }
                        Text(order.title)
                          .font(.system(size: 11.0, weight: .regular))
                          .foregroundStyle(.white)
                          .lineLimit(2)
                          .multilineTextAlignment(isArabic ? .trailing : .leading)
                        Text(order.price)
                          .font(.system(size: 10, weight: .regular))
                          .foregroundStyle(.white.opacity(0.6))
                      }
                      .padding(.all, 8)
                      Spacer()
                    }
                  } else {
                    Text("")
                    Link(destination: URL(string: "\(bundleIdentifier)://NGOFoodPickUp/orders/false")!) {
                    }.padding(.all, 0)
                  }

                }
            }

            HStack {
              RoundedRectangle(cornerRadius: 8, style: .continuous)
                .fill(Color.white.opacity(0.1))
                .overlay {
                  if items.count >= 2 {
                    let order = items[1]
                    Link(destination: URL(string: "\(bundleIdentifier)://NGOFoodPickUp/order/\(order.id)/delivered/order")!) {
                      VStack(alignment: isArabic ? .trailing : .leading, spacing: 6) {
                        //                      let url = URL(string: order.imageURL)
                        //                      NetworkImage(url: url, width: 26)
                        //                        .frame(width: 26, height: 35)
                        //                        .imageScale(.small)
                        //                        .cornerRadius(4)
                        HStack {
                          Image(uiImage: order.image)
                            .resizable()
                            .frame(width: 26, height: 35)
                            .imageScale(.small)
                            .cornerRadius(4)
                          Spacer()
                          Link(destination: URL(string: "\(bundleIdentifier)://NGOFoodPickUp/order/\(order.id)/delivered/reorder")!) {
                            Button {
                              print("Clicked")
                            } label: {
                              Image("ic_reOrder")
                                .resizable()
                                .scaledToFill()
                                .frame(width: 28, height: 28)
                            }

                          }
                          .frame(width: 28, height: 28)
                          .padding(.trailing, 8)
                        }
                        Text(order.title)
                          .font(.system(size: 11.0, weight: .regular))
                          .foregroundStyle(.white)
                          .lineLimit(2)
                          .multilineTextAlignment(isArabic ? .trailing : .leading)
                        Text(order.price)
                          .font(.system(size: 10, weight: .regular))
                          .foregroundStyle(.white.opacity(0.6))
                      }
                      .padding(.all, 8)
                      Spacer()
                    }
                  }  else {
                    Text("")
                    Link(destination: URL(string: "\(bundleIdentifier)://NGOFoodPickUp/orders/false")!) {
                    }.padding(.all, 0)
                  }
                }
            }

            HStack {
              RoundedRectangle(cornerRadius: 8, style: .continuous)
                .fill(Color.white.opacity(0.1))
                .overlay {
                  if items.count >= 3 {
                    let order = items[2]
                    Link(destination: URL(string: "\(bundleIdentifier)://NGOFoodPickUp/order/\(order.id)/delivered/order")!) {
                      VStack(alignment: isArabic ? .trailing : .leading, spacing: 6) {
                        //                      let url = URL(string: order.imageURL)
                        //                      NetworkImage(url: url, width: 26)
                        //                        .frame(width: 26, height: 35)
                        //                        .imageScale(.small)
                        //                        .cornerRadius(4)
                        HStack {
                          Image(uiImage: order.image)
                            .resizable()
                            .frame(width: 26, height: 35)
                            .imageScale(.small)
                            .cornerRadius(4)
                          Spacer()
                          Link(destination: URL(string: "\(bundleIdentifier)://NGOFoodPickUp/order/\(order.id)/delivered/reorder")!) {
                            Button {
                              print("Clicked")
                            } label: {
                              Image("ic_reOrder")
                                .resizable()
                                .scaledToFill()
                                .frame(width: 28, height: 28)
                            }

                          }
                          .frame(width: 28, height: 28)
                          .padding(.trailing, 8)
                        }
                        Text(order.title)
                          .font(.system(size: 11.0, weight: .regular))
                          .foregroundStyle(.white)
                          .lineLimit(2)
                          .multilineTextAlignment(isArabic ? .trailing : .leading)
                        Text(order.price)
                          .font(.system(size: 10, weight: .regular))
                          .foregroundStyle(.white.opacity(0.6))
                      }
                      .padding(.all, 8)
                      Spacer()
                    }
                  }  else {
                    Text("")
                    Link(destination: URL(string: "\(bundleIdentifier)://NGOFoodPickUp/orders/false")!) {
                    }.padding(.all, 0)
                  }
                }
            }

          }
          .widgetURL(URL(string: "\(bundleIdentifier)://NGOFoodPickUp/orders/false")!)
        }
      }
      .padding([.top, .bottom], 0)
      .widgetURL(URL(string: "\(bundleIdentifier)://NGOFoodPickUp/orders/false")!)
    }
  }

}

//#Preview("Order Item") {
//  LastOrderView(.init(date: .now, imageURL: "", name: "store", price: "100.0 SAR"))
//}

func getCurrentLanguage() -> String? {
  let language = Locale.preferredLanguages.first
  return language
}


extension Locale {

  static var preferredLanguageNScripCodes: [String] {
    Locale.preferredLanguages.compactMap {
      if #available(iOS 16.0, *) {
        if let scriptCode = Locale(identifier: $0).language.script?.identifier,
           let languageCode = Locale(identifier: $0).language.languageCode?.identifier {
          return languageCode + "-" + scriptCode
        }
        return Locale(identifier: $0).language.languageCode?.identifier
      } else {
        if let scriptCode = Locale(identifier: $0).scriptCode,
           let languageCode = Locale(identifier: $0).languageCode {
          return languageCode + "-" + scriptCode
        }
        return Locale(identifier: $0).languageCode
      }
    }
  }
}
