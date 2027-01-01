yarn

cd .. && cd ..
phrase pull

sed -i '' 's/transform-remove-console//g' babel.config.js
sed -i '' '22s/'plugins'/\/\/plugins/g' babel.config.js
mkdir android/app/src/main/java/com/urpay/consumer/sit

# setup firebase
cp fastlane/Env/.env.sit .env.production
cp fastlane/Env/mainEnv.ts env.ts
cp fastlane/GoogleService/sit.json  android/app/google-services.json
