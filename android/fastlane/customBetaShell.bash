cd ..

# change application name
sed -i '' 's/urpay/urpayBETA/g' app/src/main/res/values/strings.xml

# update DigitalAI blueprint for Beta
sed -i '' 's/com.urpay.consumer.SecurityTamperAction/com.urpay.consumer.beta.SecurityTamperAction/g' ../digitalaiAndroidNative/bluePrint/androidBluePrint.json

# restructure app for beta
sed -i '' 's/com.urpay.consumer/com.urpay.consumer.beta/g' app/src/debug/java/com/consumer/ReactNativeFlipper.java
sed -i '' 's/com.urpay.consumer/com.urpay.consumer.beta/g' app/build.gradle
sed -i '' 's/\/\*\*Config/\*\*Config/g' app/build.gradle

cd app/src/main

sed -i '' 's/com.urpay.consumer/com.urpay.consumer.beta/g' res/values/strings.xml
sed -i '' 's/com.urpay.consumer/com.urpay.consumer.beta/g' AndroidManifest.xml

cd java/com/urpay/consumer

sed -i '' 's/com.urpay.consumer/com.urpay.consumer.beta/g' MainApplication.java
sed -i '' 's/com.urpay.consumer/com.urpay.consumer.beta/g' MainActivity.java
sed -i '' 's/com.urpay.consumer/com.urpay.consumer.beta/g' EnvironmentCheckActivity.java
sed -i '' 's/com.urpay.consumer/com.urpay.consumer.beta/g' GibProviderImpl.java
sed -i '' 's/com.urpay.consumer/com.urpay.consumer.beta/g' JailRootedModule.java
sed -i '' 's/com.urpay.consumer/com.urpay.consumer.beta/g' JailRootedPackage.java
sed -i '' 's/com.urpay.consumer/com.urpay.consumer.beta/g' SecurityTamperAction.java

cd JailRooted
sed -i '' 's/com.urpay.consumer/com.urpay.consumer.beta/g' CheckApiVersion.java
sed -i '' 's/com.urpay.consumer/com.urpay.consumer.beta/g' GreaterThan23.java
sed -i '' 's/com.urpay.consumer/com.urpay.consumer.beta/g' LessThan23.java
sed -i '' 's/com.urpay.consumer/com.urpay.consumer.beta/g' RootedCheck.java
cd ..

sed -i '' 's/\/\*\*Config/\*\*Config/g' MainActivity.java
sed -i '' 's/\/\*\*Config/\*\*Config/g' EnvironmentCheckActivity.java
sed -i '' 's/\/\*\*Config/\*\*Config/g' JailRooted/RootedCheck.java

mkdir beta
mv -v MainActivity.java  beta
mv -v MainApplication.java  beta
mv -v EnvironmentCheckActivity.java  beta
mv -v GibProviderImpl.java  beta
mv -v JailRootedModule.java  beta
mv -v JailRootedPackage.java  beta
mv -v SecurityTamperAction.java  beta

cd beta
mkdir JailRooted

mv -v ../JailRooted/CheckApiVersion.java JailRooted
mv -v ../JailRooted/GreaterThan23.java JailRooted
mv -v ../JailRooted/LessThan23.java JailRooted
mv -v ../JailRooted/RootedCheck.java JailRooted
