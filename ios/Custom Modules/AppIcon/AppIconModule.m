//
//  AppIconModule.m
//  DWP
//
//  Bridges AppIconModule.swift to React Native.
//

#import <Foundation/Foundation.h>
#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(AppIconModule, NSObject)
RCT_EXTERN_METHOD(setIcon:(nullable NSString *)iconName resolver:(RCTPromiseResolveBlock)resolve rejecter:(RCTPromiseRejectBlock)reject)
@end
