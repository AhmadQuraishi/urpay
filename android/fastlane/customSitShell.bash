#!/usr/bin/env bash

set -u

safe_sed_replace() {
	local from="$1"
	local to="$2"
	local file="$3"
	if [ -f "$file" ]; then
		sed -i '' "s/${from}/${to}/g" "$file"
	else
		echo "[customSitShell] skip missing file: $file"
	fi
}

safe_mv() {
	local src="$1"
	local dst="$2"
	if [ -f "$src" ]; then
		mv -v "$src" "$dst"
	else
		echo "[customSitShell] skip missing source: $src"
	fi
}

safe_mv_dir_contents() {
	local src_dir="$1"
	local dst_dir="$2"
	if [ -d "$src_dir" ]; then
		mkdir -p "$dst_dir"
		find "$src_dir" -mindepth 1 -maxdepth 1 -type f -exec mv -v {} "$dst_dir" \;
	fi
}

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
ANDROID_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
cd "$ANDROID_DIR"

JAVA_ROOT="app/src/main/java/com/urpay/consumer"
SIT_DIR="$JAVA_ROOT/sit"

# change application name
safe_sed_replace 'urpay' 'urpaySIT' 'app/src/main/res/values/strings.xml'

# update DigitalAI blueprint for SIT
safe_sed_replace 'com.urpay.consumer.SecurityTamperAction' 'com.urpay.consumer.sit.SecurityTamperAction' '../digitalaiAndroidNative/bluePrint/androidBluePrint.json'

# update package references in known app files
safe_sed_replace 'com.urpay.consumer' 'com.urpay.consumer.sit' 'app/src/debug/java/com/urpay/consumer/ReactNativeFlipper.java'
safe_sed_replace 'com.urpay.consumer' 'com.urpay.consumer.sit' 'app/src/debug/java/com/consumer/ReactNativeFlipper.java'
safe_sed_replace 'com.urpay.consumer' 'com.urpay.consumer.sit' 'app/build.gradle'
safe_sed_replace 'com.urpay.consumer' 'com.urpay.consumer.sit' 'app/src/main/res/values/strings.xml'
safe_sed_replace 'com.urpay.consumer' 'com.urpay.consumer.sit' 'app/src/main/AndroidManifest.xml'

# If a previous SIT run moved sources into ./sit, restore them first so we can re-run safely.
if [ -d "$SIT_DIR" ] && [ ! -f "$JAVA_ROOT/MainActivity.kt" ]; then
	safe_mv "$SIT_DIR/MainActivity.kt" "$JAVA_ROOT"
	safe_mv "$SIT_DIR/MainApplication.kt" "$JAVA_ROOT"
	safe_mv "$SIT_DIR/GibProviderImpl.java" "$JAVA_ROOT"
	safe_mv "$SIT_DIR/JailRootedModule.java" "$JAVA_ROOT"
	safe_mv "$SIT_DIR/JailRootedPackage.java" "$JAVA_ROOT"
	safe_mv "$SIT_DIR/SecurityTamperAction.java" "$JAVA_ROOT"
	safe_mv "$SIT_DIR/LanguageBroadcast.kt" "$JAVA_ROOT"
	safe_mv "$SIT_DIR/Order.kt" "$JAVA_ROOT"
	safe_mv "$SIT_DIR/OrdersWidget.kt" "$JAVA_ROOT"
	safe_mv "$SIT_DIR/OrderView.kt" "$JAVA_ROOT"
	safe_mv "$SIT_DIR/SharedStoragePackager.kt" "$JAVA_ROOT"
	safe_mv "$SIT_DIR/WidgetModuleAndroid.kt" "$JAVA_ROOT"

	safe_mv_dir_contents "$SIT_DIR/JailRooted" "$JAVA_ROOT/JailRooted"
	safe_mv_dir_contents "$SIT_DIR/module/emitter" "$JAVA_ROOT/module/emitter"
	safe_mv_dir_contents "$SIT_DIR/SamsungPay" "$JAVA_ROOT/SamsungPay"

	rm -rf "$SIT_DIR"
fi

# If sit exists but sources are already present, remove stale sit folder to avoid duplicates.
if [ -d "$SIT_DIR" ] && [ -f "$JAVA_ROOT/MainActivity.kt" ]; then
	rm -rf "$SIT_DIR"
fi

# Replace package name in all supported source files from the root package folder.
for file in \
	"$JAVA_ROOT/MainApplication.kt" \
	"$JAVA_ROOT/MainActivity.kt" \
	"$JAVA_ROOT/GibProviderImpl.java" \
	"$JAVA_ROOT/JailRootedModule.java" \
	"$JAVA_ROOT/JailRootedPackage.java" \
	"$JAVA_ROOT/SecurityTamperAction.java" \
	"$JAVA_ROOT/LanguageBroadcast.kt" \
	"$JAVA_ROOT/Order.kt" \
	"$JAVA_ROOT/OrdersWidget.kt" \
	"$JAVA_ROOT/OrderView.kt" \
	"$JAVA_ROOT/SharedStoragePackager.kt" \
	"$JAVA_ROOT/WidgetModuleAndroid.kt" \
	"$JAVA_ROOT/JailRooted/CheckApiVersion.java" \
	"$JAVA_ROOT/JailRooted/GreaterThan23.java" \
	"$JAVA_ROOT/JailRooted/LessThan23.java" \
	"$JAVA_ROOT/JailRooted/RootedCheck.java" \
	"$JAVA_ROOT/module/emitter/EventEmitter.java" \
	"$JAVA_ROOT/module/emitter/EventEmitterPackage.java" \
	"$JAVA_ROOT/SamsungPay/SamsungPayModule.java" \
	"$JAVA_ROOT/SamsungPay/SamsungPayPackage.java"
do
	safe_sed_replace 'com.urpay.consumer' 'com.urpay.consumer.sit' "$file"
done

# Move files under sit package.
mkdir -p "$SIT_DIR/JailRooted" "$SIT_DIR/module/emitter" "$SIT_DIR/SamsungPay"

safe_mv "$JAVA_ROOT/MainActivity.kt" "$SIT_DIR"
safe_mv "$JAVA_ROOT/MainApplication.kt" "$SIT_DIR"
safe_mv "$JAVA_ROOT/GibProviderImpl.java" "$SIT_DIR"
safe_mv "$JAVA_ROOT/JailRootedModule.java" "$SIT_DIR"
safe_mv "$JAVA_ROOT/JailRootedPackage.java" "$SIT_DIR"
safe_mv "$JAVA_ROOT/SecurityTamperAction.java" "$SIT_DIR"
safe_mv "$JAVA_ROOT/LanguageBroadcast.kt" "$SIT_DIR"
safe_mv "$JAVA_ROOT/Order.kt" "$SIT_DIR"
safe_mv "$JAVA_ROOT/OrdersWidget.kt" "$SIT_DIR"
safe_mv "$JAVA_ROOT/OrderView.kt" "$SIT_DIR"
safe_mv "$JAVA_ROOT/SharedStoragePackager.kt" "$SIT_DIR"
safe_mv "$JAVA_ROOT/WidgetModuleAndroid.kt" "$SIT_DIR"

safe_mv "$JAVA_ROOT/JailRooted/CheckApiVersion.java" "$SIT_DIR/JailRooted"
safe_mv "$JAVA_ROOT/JailRooted/GreaterThan23.java" "$SIT_DIR/JailRooted"
safe_mv "$JAVA_ROOT/JailRooted/LessThan23.java" "$SIT_DIR/JailRooted"
safe_mv "$JAVA_ROOT/JailRooted/RootedCheck.java" "$SIT_DIR/JailRooted"

safe_mv "$JAVA_ROOT/module/emitter/EventEmitter.java" "$SIT_DIR/module/emitter"
safe_mv "$JAVA_ROOT/module/emitter/EventEmitterPackage.java" "$SIT_DIR/module/emitter"

safe_mv "$JAVA_ROOT/SamsungPay/SamsungPayModule.java" "$SIT_DIR/SamsungPay"
safe_mv "$JAVA_ROOT/SamsungPay/SamsungPayPackage.java" "$SIT_DIR/SamsungPay"
