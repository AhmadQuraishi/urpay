//
//  LoginService.swift
//  WalletExtensionUI
//
//  Created by Ahmed Wahdan on 06/06/2024.
//

import Foundation

struct LoginRequest: Codable {
  let passCode: String
  let firstLoginFlg: Bool
}

struct LoginResponse: Codable {
  let header: Header
  let body: Body
  
  init(json: JSON) {
    header = Header(json: json["header"])
    body = Body(json: json["body"])
  }
  
  struct Header: Codable {
    let requestId: String
    let status: Status
    
    init(json: JSON) {
      requestId = json["requestId"].stringValue
      status = Status(json: json["status"])
    }
    
    struct Status: Codable {
      let code: String
      let description: String
      init(json: JSON) {
        code = json["code"].stringValue
        description = json["description"].stringValue
      }
    }
  }
  
  struct Body: Codable {
    let consumerId: String
    let consumerName: ConsumerName
    let consumerStatus: String
    let mobileNumber: String
    let wallets: [Wallet]
    let kycDate: String
    let isIdExpired: Bool
    let isIdValidated: Bool
    let pendingTermsAndConditionVersion: String
    
    init(json: JSON) {
      consumerId = json["consumerId"].stringValue
      consumerName = ConsumerName(json: json["consumerName"])
      consumerStatus = json["consumerStatus"].stringValue
      mobileNumber = json["mobileNumber"].stringValue
      wallets = json["wallets"].arrayValue.map { Wallet(json: $0) }
      kycDate = json["kycDate"].stringValue
      isIdExpired = json["isIdExpired"].boolValue
      isIdValidated = json["isIdValidated"].boolValue
      pendingTermsAndConditionVersion = json["pendingTermsAndConditionVersion"].stringValue
    }
    
    struct ConsumerName: Codable {
      let firstName: String
      let fatherName: String
      let grandFatherName: String
      let familyName: String
      let fullName: String
      
      init(json: JSON) {
        firstName = json["firstName"].stringValue
        fatherName = json["fatherName"].stringValue
        grandFatherName = json["grandFatherName"].stringValue
        familyName = json["familyName"].stringValue
        fullName = json["fullName"].stringValue
      }
    }
    
    struct Wallet: Codable {
      let walletNumber: String
      let walletType: String
      let walletTier: String
      
      init(json: JSON) {
        walletNumber = json["walletNumber"].stringValue
        walletType = json["walletType"].stringValue
        walletTier = json["walletTier"].stringValue
      }
    }
  }
}

struct ResponseHeaders: Codable {
  let contentType: String?
  let refreshToken: String?
  let originalHTTPStatusCode: String?
  let sessionId: String?
  let principleType: String?
  let setCookie: String?
  let principleId: String?
  let securityToken: String?
  let date: String?
  let requestId: String?
  let connection: String?
  let globalTransactionId: String?
  let backsideTransport: String?
}

func login(userInfo: UserInfo, completion: @escaping (Result<(LoginResponse, ResponseHeaders), Error>) -> Void) {
  guard let url = URL(string: "https://wallet.neoleap.com.sa/walletapp/v1/authentication/consumers/login") else {
    completion(.failure(NSError(domain: "", code: -1, userInfo: [NSLocalizedDescriptionKey: "Invalid URL"])))
    return
  }
  
  var request = URLRequest(url: url)
  request.httpMethod = "POST"
  request.setValue("application/json", forHTTPHeaderField: "Content-Type")
  
  let headers = [
    "X-Content-Type": userInfo.headers.xContentType,
    "X-Request-Id": UUID().uuidString,
    "X-Device-Token": userInfo.headers.xDeviceToken,
    "X-Device-Id": userInfo.headers.xDeviceId,
    "X-Device-Name": userInfo.headers.xDeviceName,
    "X-Session-Language": userInfo.headers.xSessionLanguage,
    "X-Device-Platform": "IOS",
    "X-App-Version": userInfo.headers.xAppVersion,
    "X-Latitude": userInfo.headers.xLatitude,
    "X-Longitude": userInfo.headers.xLongitude,
    "x-fp-latitude": userInfo.headers.xFpLatitude,
    "x-fp-longitude": userInfo.headers.xFpLongitude,
    "X-Client-Id": userInfo.headers.xClientId,
    "strapi_token": userInfo.headers.strapiToken,
    "x-push-notification-os-enabled-flag": "true"
  ]
  
  print("headers: \(headers)")
  
  request.allHTTPHeaderFields = headers
  
  let loginRequest = LoginRequest(passCode: userInfo.encryptedPasscode, firstLoginFlg: false)
  guard let httpBody = try? JSONEncoder().encode(loginRequest) else {
    completion(.failure(NSError(domain: "", code: -1, userInfo: [NSLocalizedDescriptionKey: "Failed to encode request body"])))
    return
  }
  
  request.httpBody = httpBody
  
  URLSession.shared.dataTask(with: request) { data, response, error in
    if let error = error {
      completion(.failure(error))
      return
    }
    
    guard let data = data, let httpResponse = response as? HTTPURLResponse else {
      completion(.failure(NSError(domain: "", code: -1, userInfo: [NSLocalizedDescriptionKey: "No data received"])))
      return
    }
    
    let responseHeaders = ResponseHeaders(
      contentType: httpResponse.value(forHTTPHeaderField: "Content-Type"),
      refreshToken: httpResponse.value(forHTTPHeaderField: "X-Refresh-Security-Token"),
      originalHTTPStatusCode: httpResponse.value(forHTTPHeaderField: "X-Original-HTTP-Status-Code"),
      sessionId: httpResponse.value(forHTTPHeaderField: "X-Session-Id"),
      principleType: httpResponse.value(forHTTPHeaderField: "X-Principle-Type"),
      setCookie: httpResponse.value(forHTTPHeaderField: "Set-Cookie"),
      principleId: httpResponse.value(forHTTPHeaderField: "X-Principle-Id"),
      securityToken: httpResponse.value(forHTTPHeaderField: "X-Security-Token"),
      date: httpResponse.value(forHTTPHeaderField: "Date"),
      requestId: httpResponse.value(forHTTPHeaderField: "X-Request-Id"),
      connection: httpResponse.value(forHTTPHeaderField: "Connection"),
      globalTransactionId: httpResponse.value(forHTTPHeaderField: "X-Global-Transaction-ID"),
      backsideTransport: httpResponse.value(forHTTPHeaderField: "X-Backside-Transport")
    )
    
    do {
      let jsonString = String(data: data, encoding: .utf8)
      print("Response JSON String: \(jsonString ?? "No Data")")
      
      let json = try JSON(data: data)
      let loginResponse = LoginResponse(json: json)
      completion(.success((loginResponse, responseHeaders)))
    } catch {
      print("Decoding error: \(error.localizedDescription)")
      completion(.failure(error))
    }
  }.resume()
}
