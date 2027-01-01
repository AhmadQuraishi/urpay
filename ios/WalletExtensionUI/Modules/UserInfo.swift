//
//  UserInfo.swift
//  WalletExtensionUI
//
//  Created by Ahmed Wahdan on 05/06/2024.
//

import Foundation

func getUserInfo(isUIExtension: Bool = true) -> String? {
  // Define the service identifier and access group
  let service = "UserInfo"
  guard let environment = currentEnvironment() else {
    print("Error: Unable to determine environment")
    return nil
  }
  
  // Retrieve the data from the Keychain
  guard let data = getGenericPassword(forService: service, accessGroup: environment.accessGroup) else {
    print("Error retrieving user info data from Keychain")
    return nil
  }
  
  // Convert the data to a string
  guard let userInfoString = String(data: data, encoding: .utf8) else {
    print("Error converting data to string")
    return nil
  }
  
  return userInfoString
}

private func getGenericPassword(forService service: String, accessGroup: String?) -> Data? {
  // Define query dictionary
  var query: [String: Any] = [
    kSecClass as String: kSecClassGenericPassword,
    kSecAttrService as String: service,
    kSecMatchLimit as String: kSecMatchLimitOne,
    kSecReturnData as String: true
  ]
  
  // If access group is provided, add it to the query
  if let accessGroup = accessGroup {
    query[kSecAttrAccessGroup as String] = accessGroup
  }
  
  // Retrieve the item from the Keychain
  var result: AnyObject?
  let status = SecItemCopyMatching(query as CFDictionary, &result)
  guard status == errSecSuccess, let data = result as? Data else {
    print("Error retrieving data from Keychain. Status: \(status)")
    return nil
  }
  
  return data
}

struct UserInfo {
  let consumerId: String
  let encryptedPasscode: String
  let passcode: String
  let headers: Headers
  
  init(json: JSON) {
    consumerId = json["consumerId"].stringValue
    encryptedPasscode = json["encryptedPasscode"].stringValue
    passcode = json["passcode"].stringValue
    headers = Headers(json: json["headers"])
  }
  
  struct Headers {
    let xContentType: String
    let xRequestId: String
    let xDeviceToken: String
    let xDeviceId: String
    let xDeviceName: String
    let xSessionLanguage: String
    let xDevicePlatform: String
    let xAppVersion: String
    let xLatitude: String
    let xLongitude: String
    let xFpLatitude: String
    let xFpLongitude: String
    let xClientId: String
    let xPrincipleId: String
    let strapiToken: String
    
    init(json: JSON) {
      xContentType = json["X-Content-Type"].stringValue
      xRequestId = json["X-Request-Id"].stringValue
      xDeviceToken = json["X-Device-Token"].stringValue
      xDeviceId = json["X-Device-Id"].stringValue
      xDeviceName = json["X-Device-Name"].stringValue
      xSessionLanguage = json["X-Session-Language"].stringValue
      xDevicePlatform = json["X-Device-Platform"].stringValue
      xAppVersion = json["X-App-Version"].stringValue
      xLatitude = json["X-Latitude"].stringValue
      xLongitude = json["X-Longitude"].stringValue
      xFpLatitude = json["x-fp-latitude"].stringValue
      xFpLongitude = json["x-fp-longitude"].stringValue
      xClientId = json["X-Client-Id"].stringValue
      xPrincipleId = json["X-Principle-Id"].stringValue
      strapiToken = json["strapi_token"].stringValue
    }
  }
}

func parseUserInfo(from jsonString: String) -> UserInfo? {
  let json = JSON(parseJSON: jsonString)
  return UserInfo(json: json)
}


