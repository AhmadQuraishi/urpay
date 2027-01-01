//
//  OrderStorage.m
//  DWP
//
//  Created by Ahmed Wahdan on 04/02/2024.
//

#import "WidgetModuleiOS.h"
#import "React/RCTLog.h"
#import "DWP-Swift.h"
#import "EnvironmentManager.h"

@implementation WidgetModuleiOS

RCT_EXPORT_MODULE();

- (NSString *)currentEnvironmentSuiteName {
    Environment environment = [EnvironmentManager currentEnvironment];
    return [EnvironmentManager suiteNameForEnvironment:environment];
}

// We can send back a promise to our JavaScript environment :)
RCT_EXPORT_METHOD(setOrders:(NSString *)data
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
{
  @try {
    NSString *suiteName = [self currentEnvironmentSuiteName];
    if (!suiteName) {
      reject(@"get_error", @"Unable to determine environment", nil);
      return;
    }

    NSUserDefaults *shared = [[NSUserDefaults alloc] initWithSuiteName:suiteName];
    NSLog(@"Orders data%@", data);
    [shared setObject:data forKey:@"widgetOrderData"];
    [shared synchronize];
    
    if (@available(iOS 14, *)) {
      OrdersManager *managerObject = [[OrdersManager alloc] init];
      [managerObject reloadTimelineProvider];
    } else {
      // Fallback on earlier versions
    }
    resolve(@"true");
  } @catch(NSException *exception) {
    reject(@"get_error", exception.reason, nil);
  }
}

RCT_EXPORT_METHOD(addLastOrder:(NSString *)data
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
{
  @try {
    if (@available(iOS 14, *)) {
      OrdersManager *managerObject = [[OrdersManager alloc] init];
      [managerObject updateOrdersWithOrder:data];
      NSLog(@"Orders data%@", data);
    } else {
      // Fallback on earlier versions
    }
    resolve(@"true");
  } @catch(NSException *exception) {
    reject(@"get_error", exception.reason, nil);
  }
}

RCT_EXPORT_METHOD(isOrderExist:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
{
  @try {
    NSString *suiteName = [self currentEnvironmentSuiteName];
    if (!suiteName) {
      reject(@"get_error", @"Unable to determine environment", nil);
      return;
    }

    NSUserDefaults *shared = [[NSUserDefaults alloc] initWithSuiteName:suiteName];
    NSString *data = [shared objectForKey:@"widgetOrderData"];
    NSLog(@"Orders data%@", data);
    if (data != nil) {
        resolve(@"true");
    } else {
        resolve(@"false");
    }
  } @catch(NSException *exception) {
    reject(@"get_error", exception.reason, nil);
  }
}

@end
