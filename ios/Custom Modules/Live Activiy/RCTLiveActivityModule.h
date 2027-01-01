//
//  RCTLiveActivityModule.h
//  DWP
//
//  Created by Emad Abdelrahman on 25/09/2023.
//

#import <React/RCTBridgeModule.h>


@class LiveActivityManager;
@interface RCTLiveActivityModule : NSObject <RCTBridgeModule>

@property (strong,nonatomic) LiveActivityManager * manager;

@end
