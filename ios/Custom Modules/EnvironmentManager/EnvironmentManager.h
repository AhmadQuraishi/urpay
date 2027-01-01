//
//  EnvironmentManager.h
//  DWP
//
//  Created by Ahmed Wahdan on 10/07/2024.
//

#import <Foundation/Foundation.h>

// Define the Environment enum
typedef NS_ENUM(NSInteger, Environment) {
    EnvironmentConsumer,
    EnvironmentConsumerSIT,
    EnvironmentConsumerUIExtension,
    EnvironmentConsumerNonUIExtension,
    EnvironmentConsumerSITUIExtension,
    EnvironmentConsumerSITNonUIExtension,
    EnvironmentConsumerSITWidget,
    EnvironmentConsumerWidget
};

@interface EnvironmentManager : NSObject

// Methods to get access group and suite name
+ (NSString *)accessGroupForEnvironment:(Environment)environment;
+ (NSString *)suiteNameForEnvironment:(Environment)environment;

// Method to get the current environment based on the bundle identifier
+ (Environment)currentEnvironment;

@end
