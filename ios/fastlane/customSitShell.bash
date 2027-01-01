#!/bin/bash

cd ..

# Update project identifiers for Widget
sed -i '' 's/com.urpay.consumer.widget/com.urpay.consumer.sit.widget/g' DWP.xcodeproj/project.pbxproj
sed -i '' 's/urpay/urpaySIT/g' DWPWidget/LastOrderView.swift

# Update project identifiers for Wallet UI Extension
# sed -i '' 's/com.urpay.consumer.IssuerUIExtension/com.urpay.consumer.sit.IssuerUIExtension/g' DWP.xcodeproj/project.pbxproj
# sed -i '' 's/urpay/urpaySIT/g' WalletExtensionUI/IntentViewController.swift

# Update project identifiers for Wallet Non-UI Extension
# sed -i '' 's/com.urpay.consumer.IssuerNonUIExtension/com.urpay.consumer.sit.IssuerNonUIExtension/g' DWP.xcodeproj/project.pbxproj
# sed -i '' 's/urpay/urpaySIT/g' WalletExtension/IntentHandler.swift

# Add GoogleService-Info.plist
cat <<EOF > GoogleService-Info.plist
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>CLIENT_ID</key>
    <string>575978084305-6s865et8vpr8ktqurs5s2fd3me000u0q.apps.googleusercontent.com</string>
    <key>REVERSED_CLIENT_ID</key>
    <string>com.googleusercontent.apps.575978084305-6s865et8vpr8ktqurs5s2fd3me000u0q</string>
    <key>API_KEY</key>
    <string>AIzaSyDUezPEjf31p5EWzne6fQ1T11P0DsBQDCE</string>
    <key>GCM_SENDER_ID</key>
    <string>575978084305</string>
    <key>PLIST_VERSION</key>
    <string>1</string>
    <key>BUNDLE_ID</key>
    <string>com.urpay.consumer.sit</string>
    <key>PROJECT_ID</key>
    <string>urpay-np101</string>
    <key>STORAGE_BUCKET</key>
    <string>urpay-np101.appspot.com</string>
    <key>IS_ADS_ENABLED</key>
    <false/>
    <key>IS_ANALYTICS_ENABLED</key>
    <false/>
    <key>IS_APPINVITE_ENABLED</key>
    <true/>
    <key>IS_GCM_ENABLED</key>
    <true/>
    <key>IS_SIGNIN_ENABLED</key>
    <true/>
    <key>GOOGLE_APP_ID</key>
    <string>1:575978084305:ios:1de8e818b5cb06d9f332f0</string>
    <key>DATABASE_URL</key>
    <string>https://urpay-np101-default-rtdb.firebaseio.com</string>
</dict>
</plist>
EOF
