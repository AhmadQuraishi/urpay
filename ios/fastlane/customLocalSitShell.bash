cd ..
yarn
pod install
brew install xcbeautify

# setup sit configuration
sed -i '' 's/com.urpay.consumer/com.urpay.consumer.sit/g' DWP.xcodeproj/project.pbxproj
sed -i '' 's/urpay/urpaySIT/g' DWP/Info.plist
sed -i '' 's/<\/dict><\/plist>/<key>ITSAppUsesNonExemptEncryption<\/key><false\/><\/dict><\/plist>/g' DWP/Info.plist

cd ..
phrase pull

cp fastlane/Env/.env.sit .env
cp fastlane/Env/.env.sit .env.production
cp fastlane/Env/mainEnv.ts env.ts
# 1
# echo  '<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd"><plist version="1.0"><dict><key>CLIENT_ID</key><string>575978084305-6s865et8vpr8ktqurs5s2fd3me000u0q.apps.googleusercontent.com</string><key>REVERSED_CLIENT_ID</key><string>com.googleusercontent.apps.575978084305-6s865et8vpr8ktqurs5s2fd3me000u0q</string><key>API_KEY</key><string>AIzaSyDUezPEjf31p5EWzne6fQ1T11P0DsBQDCE</string><key>GCM_SENDER_ID</key><string>575978084305</string><key>PLIST_VERSION</key><string>1</string><key>BUNDLE_ID</key><string>com.urpay.consumer.sit</string><key>PROJECT_ID</key><string>urpay-np101</string><key>STORAGE_BUCKET</key><string>urpay-np101.appspot.com</string><key>IS_ADS_ENABLED</key><false></false><key>IS_ANALYTICS_ENABLED</key><false></false><key>IS_APPINVITE_ENABLED</key><true></true><key>IS_GCM_ENABLED</key><true></true><key>IS_SIGNIN_ENABLED</key><true></true><key>GOOGLE_APP_ID</key><string>1:575978084305:ios:1de8e818b5cb06d9f332f0</string><key>DATABASE_URL</key><string>https://urpay-np101-default-rtdb.firebaseio.com</string></dict></plist>' > GoogleService-Info.plist
# 2
cp  fastlane/GoogleService/sit.plist ios/GoogleService-Info.plist
