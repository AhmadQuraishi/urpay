#import <React/RCTEventEmitter.h>
#import <React/RCTBridgeModule.h>

// group-ib-fp 2.9.2 ships FPEventEmitter.swift with only an `@objc(FPEventEmitter)`
// annotation and no Objective-C bridging file, so React Native's bridge never
// registers it as a native module (NativeModules.FPEventEmitter stays undefined,
// crashing `new NativeEventEmitter()` in FP.getInstance()). ModuleFhpIos.swift in
// the same package ships its own ModuleFhpIos.m for exactly this reason; this file
// does the same for FPEventEmitter until Group-IB ships a corrected package.
@interface RCT_EXTERN_MODULE(FPEventEmitter, RCTEventEmitter)

@end
