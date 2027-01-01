//
//  StoreLoginData.swift
//  DWP
//
//  Created by Ahmed Wahdan on 06/06/2024.
//

import Security
import Foundation

class StoreLoginData {
  static let shared = StoreLoginData()
  
  private init() {}
  
  // Function to save data to Keychain
  private func saveToKeychain(service: String, key: String, data: Data, accessGroup: String?) -> OSStatus {
    var query: [String: Any] = [
      kSecClass as String: kSecClassGenericPassword,
      kSecAttrService as String: service,
      kSecAttrAccount as String: key,
      kSecValueData as String: data
    ]
    
    if let accessGroup = accessGroup {
      query[kSecAttrAccessGroup as String] = accessGroup
    }
    
    SecItemDelete(query as CFDictionary) // Delete any existing item
    return SecItemAdd(query as CFDictionary, nil)
  }
  
  // Function to retrieve data from Keychain
  private func loadFromKeychain(service: String, key: String, accessGroup: String?) -> Data? {
    var query: [String: Any] = [
      kSecClass as String: kSecClassGenericPassword,
      kSecAttrService as String: service,
      kSecAttrAccount as String: key,
      kSecReturnData as String: kCFBooleanTrue!,
      kSecMatchLimit as String: kSecMatchLimitOne
    ]
    
    if let accessGroup = accessGroup {
      query[kSecAttrAccessGroup as String] = accessGroup
    }
    
    var result: AnyObject?
    let status = SecItemCopyMatching(query as CFDictionary, &result)
    guard status == errSecSuccess else { return nil }
    return result as? Data
  }
  
  // Function to store response and headers in Keychain
  func storeLoginData(response: LoginResponse, headers: ResponseHeaders) {
    do {
      let service = "LoginInfo"
      guard let environment = currentEnvironment() else {
        print("Error: Unable to determine environment")
        return
      }
      
      let responseData = try JSONEncoder().encode(response)
      let headersData = try JSONEncoder().encode(headers)
      
      let responseStatus = saveToKeychain(service: service, key: "loginResponse", data: responseData, accessGroup: environment.accessGroup)
      let headersStatus = saveToKeychain(service: service, key: "loginHeaders", data: headersData, accessGroup: environment.accessGroup)
      
      if responseStatus == errSecSuccess && headersStatus == errSecSuccess {
        print("Login data successfully saved in Keychain.")
      } else {
        print("Error saving login data to Keychain.")
      }
    } catch {
      print("Error encoding data: \(error.localizedDescription)")
    }
  }
  
  // Function to retrieve response from Keychain
  func getLoginResponse(isUIExtension: Bool = true) -> LoginResponse? {
    let service = "LoginInfo"
    guard let environment = currentEnvironment() else {
      print("Error: Unable to determine environment")
      return nil
    }
    
    guard let responseData = loadFromKeychain(service: service, key: "loginResponse", accessGroup: environment.accessGroup) else {
      print("Error retrieving login response data from Keychain.")
      return nil
    }
    
    do {
      let response = try JSONDecoder().decode(LoginResponse.self, from: responseData)
      return response
    } catch {
      print("Error decoding login response data: \(error.localizedDescription)")
      return nil
    }
  }
  
  // Function to retrieve headers from Keychain
  func getLoginHeaders(isUIExtension: Bool = true) -> ResponseHeaders? {
    let service = "LoginInfo"
    guard let environment = currentEnvironment() else {
      print("Error: Unable to determine environment")
      return nil
    }
    
    guard let headersData = loadFromKeychain(service: service, key: "loginHeaders", accessGroup: environment.accessGroup) else {
      print("Error retrieving login headers data from Keychain.")
      return nil
    }
    
    do {
      let response = try JSONDecoder().decode(ResponseHeaders.self, from: headersData)
      return response
    } catch {
      print("Error decoding login headers data: \(error.localizedDescription)")
      return nil
    }
  }
  
}
