//
//  RCTLiveActivityModule.m
//  DWP
//
//  Created by Emad Abdelrahman on 25/09/2023.
//

#import "RCTLiveActivityModule.h"
#import <React/RCTLog.h>
#import "DWP-Swift.h"

@implementation RCTLiveActivityModule

- (instancetype)init {
  self = [super init];
  if (self) {
    if (@available(iOS 16.2, *)) {
      self.manager = [LiveActivityManager new];
    }
  }
  return self;
}


RCT_EXPORT_METHOD(start:(NSString *)name
                  iconUrl:(NSString *)iconUrl
                  status:(NSString *)status
                  message:(NSString *)message
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
{
  @try {
    RCTLogInfo(@"Starting to create live activity %@ at %@", name, iconUrl);
    if (@available(iOS 16.2, *)) {
      [self.manager startWithCompletionWithName:name iconUrl:iconUrl status:status message:message completion:^(NSString *token, NSError *error) {
        if (error) {
          reject(@"activity_error", @"Failed to start live activity", error);
        } else {
          resolve(token);
        }
      }];
    } else {
      reject(@"availability_error", @"Live activities are only available in iOS 16.2 and above", nil);
    }
  } @catch (NSException *exception) {
    reject(@"exception_error", [NSString stringWithFormat:@"Exception: %@", exception.reason], nil);
  }
}

RCT_EXPORT_METHOD(end)
{
  @try {
    RCTLogInfo(@"Ending");
    if (@available(iOS 16.1, *)) {
      [self.manager endWithStatus:@"end"];
    } else {
      RCTLogInfo(@"Live activities is only available in 16.1 and above");
    }
  } @catch (NSException *exception) {
    [exception callStackSymbols];
  }
}

RCT_EXPORT_BLOCKING_SYNCHRONOUS_METHOD(getName)
{
  return [[UIDevice currentDevice] name];
  
}

// To export a module named RCTLiveActivityModule
RCT_EXPORT_MODULE();

@end
