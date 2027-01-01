//
//  EnvironmentManager.m
//  DWP
//
//  Created by Ahmed Wahdan on 10/07/2024.
//

#import "EnvironmentManager.h"

@implementation EnvironmentManager

+ (NSString *)accessGroupForEnvironment:(Environment)environment {
    switch (environment) {
        case EnvironmentConsumer:
        case EnvironmentConsumerUIExtension:
        case EnvironmentConsumerNonUIExtension:
        case EnvironmentConsumerWidget:
            return @"group.urpay.consumer";
        case EnvironmentConsumerSIT:
        case EnvironmentConsumerSITUIExtension:
        case EnvironmentConsumerSITNonUIExtension:
        case EnvironmentConsumerSITWidget:
            return @"group.urpay.consumer.sit";
        default:
            return nil;
    }
}

+ (NSString *)suiteNameForEnvironment:(Environment)environment {
    switch (environment) {
        case EnvironmentConsumer:
        case EnvironmentConsumerUIExtension:
        case EnvironmentConsumerNonUIExtension:
        case EnvironmentConsumerWidget:
            return @"group.urpay.consumer";
        case EnvironmentConsumerSIT:
        case EnvironmentConsumerSITUIExtension:
        case EnvironmentConsumerSITNonUIExtension:
        case EnvironmentConsumerSITWidget:
            return @"group.urpay.consumer.sit";
        default:
            return nil;
    }
}

+ (Environment)currentEnvironment {
    NSString *bundleIdentifier = [[NSBundle mainBundle] bundleIdentifier];
    if ([bundleIdentifier isEqualToString:@"com.urpay.consumer"]) {
        return EnvironmentConsumer;
    } else if ([bundleIdentifier isEqualToString:@"com.urpay.consumer.sit"]) {
        return EnvironmentConsumerSIT;
    } else if ([bundleIdentifier isEqualToString:@"com.urpay.consumer.IssuerUIExtension"]) {
        return EnvironmentConsumerUIExtension;
    } else if ([bundleIdentifier isEqualToString:@"com.urpay.consumer.IssuerNonUIExtension"]) {
        return EnvironmentConsumerNonUIExtension;
    } else if ([bundleIdentifier isEqualToString:@"com.urpay.consumer.sit.IssuerUIExtension"]) {
        return EnvironmentConsumerSITUIExtension;
    } else if ([bundleIdentifier isEqualToString:@"com.urpay.consumer.sit.IssuerNonUIExtension"]) {
        return EnvironmentConsumerSITNonUIExtension;
    } else if ([bundleIdentifier isEqualToString:@"com.urpay.consumer.sit.widget"]) {
        return EnvironmentConsumerSITWidget;
    } else if ([bundleIdentifier isEqualToString:@"com.urpay.consumer.widget"]) {
        return EnvironmentConsumerWidget;
    } else {
        // Handle default case if necessary
        return EnvironmentConsumer; // Or any default value
    }
}

@end
