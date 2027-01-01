//
//  ProvisionApplePayService.swift
//  WalletExtension
//
//  Created by Ahmed Wahdan on 09/06/2024.
//

import Foundation

func provisionApplePay(requestData: ProvisioningRequest, completion: @escaping (Result<(ProvisioningResponse, ProvisioningHeadersResponse), Error>) -> Void) {
  guard let url = URL(string: "https://wallet.neoleap.com.sa/walletapppci/v1/cards/apple-pay/provisioning") else {
    completion(.failure(NSError(domain: "", code: -1, userInfo: [NSLocalizedDescriptionKey: "Invalid URL"])))
    return
  }
  
  var request = URLRequest(url: url)
  request.httpMethod = "POST"
  request.setValue("application/json", forHTTPHeaderField: "Content-Type")
  
  
  let headers: [String : String]
  
  if let userInfoString = getUserInfo(isUIExtension: false) {
    if let userInfo = parseUserInfo(from: userInfoString),
       let loginHeader = StoreLoginData.shared.getLoginHeaders(isUIExtension: false) {
      
      let securityToken = loginHeader.securityToken ?? ""
      
      headers = [
        "X-Content-Type": "application/json;charset=UTF-8",
        "X-Request-Id": UUID().uuidString.lowercased(),
        "X-Device-Token": userInfo.headers.xDeviceToken,
        "X-Device-Id": userInfo.headers.xDeviceId,
        "X-Device-Name": userInfo.headers.xDeviceName,
        "X-Session-Language": userInfo.headers.xSessionLanguage,
        "X-Device-Platform": "IOS",
        "x-security-token": securityToken,
        "X-App-Version": userInfo.headers.xAppVersion,
        "X-Latitude": "\(userInfo.headers.xLatitude)",
        "X-Longitude": "\(userInfo.headers.xLongitude)",
        "x-fp-latitude": "\(userInfo.headers.xFpLatitude)",
        "x-fp-longitude": "\(userInfo.headers.xFpLongitude)",
        "X-Client-Id": "\(userInfo.headers.xClientId)",
        "strapi_token": "",
        "x-principle-id": loginHeader.principleId ?? "",
        "x-principle-type": "consumer",
        "X-Session-Id": loginHeader.sessionId ?? ""
      ]
    } else {
      headers = [:]
      return
    }
  } else {
    print("Failed user info")
    headers = [:]
    return
  }
  print("requestData: \(requestData)")
  print("headers: \(headers)")
  
  request.allHTTPHeaderFields = headers
  
  guard let httpBody = try? JSONEncoder().encode(requestData) else {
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
    
    let responseHeaders = ProvisioningHeadersResponse(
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
      let provisioningResponse = ProvisioningResponse(json: json)
      completion(.success((provisioningResponse, responseHeaders)))
    } catch {
      print("Decoding error: \(error.localizedDescription)")
      completion(.failure(error))
    }
  }.resume()
}

struct ProvisioningRequest: Codable {
  let nonce: String
  let nonceSignature: String
  let apexCertificates: [String]
  let networkName: String
  let vpan: String
  //let productType: String
}

struct ProvisioningResponse  {
  
  let header: Header
  let body: Body
  
  init(json: JSON) {
    header = Header(json: json["header"])
    body = Body(json: json["body"])
  }
  
  struct Header {
    let requestId: String
    let status: Status
    
    init(json: JSON) {
      requestId = json["requestId"].stringValue
      status = Status(json: json["status"])
    }
  }
  
  struct Status {
    let code: String
    let description: String
    
    init(json: JSON) {
      code = json["code"].stringValue
      description = json["description"].stringValue
    }
  }
  
  struct Body {
    let encryptedPassData: String
    let wrappedKey: String
    let ephemeralPublicKey: String
    let activationCode: String
    
    init(json: JSON) {
      encryptedPassData = json["encryptedPassData"].stringValue
      wrappedKey = json["wrappedKey"].stringValue
      ephemeralPublicKey = json["ephemeralPublicKey"].stringValue
      activationCode = json["activationCode"].stringValue
    }
  }
}


struct ProvisioningHeadersResponse: Codable {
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
