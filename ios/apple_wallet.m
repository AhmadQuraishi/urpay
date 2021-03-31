//
//  apple_wallet.m
//  DWP
//
//  Created by khaled jabari on 30/03/2021.
//

#import <Foundation/Foundation.h>
#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(AppleWallet, NSObject)
RCT_EXTERN_METHOD(TestPrint:(NSString *) text)
@end
