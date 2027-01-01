//
//  apple_wallet.m
//  DWP
//
//  Created by khaled jabari on 30/03/2021.
//

#import <Foundation/Foundation.h>
#import <React/RCTBridgeModule.h>
#import "React/RCTViewManager.h"

@interface RCT_EXTERN_MODULE(AppleWallet, NSObject)
RCT_EXTERN_METHOD(Initiate:(NSString *)name cardSuffix:(NSString *)cardSuffix callback:(RCTResponseSenderBlock *)successCallback)
RCT_EXTERN_METHOD(CheckAvailability:(RCTResponseSenderBlock *)successCallback)
RCT_EXTERN_METHOD(CheckIfWatchPaired:(RCTResponseSenderBlock *)successCallback)
RCT_EXTERN_METHOD(CheckIfCardAdded:(NSString *)cardSuffix  callback:(RCTResponseSenderBlock *)successCallback)
RCT_EXTERN_METHOD(ConfirmRequest:(NSString *)activiationData encryptedPassData:(NSString *)encryptedPassData wrappedKey:(NSString *)wrappedKey ephemeralPublicKey:(NSString *)ephemeralPublicKey callback:(RCTResponseSenderBlock *)successCallback)

@end
