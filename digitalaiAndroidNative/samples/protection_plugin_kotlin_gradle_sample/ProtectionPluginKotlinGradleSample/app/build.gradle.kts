plugins {
  id("com.android.application")
  id("kotlin-android")

  // apply protection android plugin here
  id("ai.digital.protect-android")
}

android {
  compileSdk = 35
  buildToolsVersion = "35.0.0"

  defaultConfig {
    namespace = "ai.digital.protectionpluginkotlingradlesample"
    minSdk = 24
    targetSdk = 35
    versionCode = 1
    versionName = "1.0"

    testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
  }

  buildTypes {
    release {
      isMinifyEnabled = false
      proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
    }
  }

  flavorDimensions += "version"
  productFlavors {
    create("dev") {
      dimension = "version"
      // signing can be declared for any build flavor
      // you can use any signing config you want, but it must be declared in signingConfigs
      signingConfig = signingConfigs["debug"]
    }
    create("prod") {
      dimension = "version"
      signingConfig = signingConfigs["debug"]
    }
  }

  compileOptions {
    sourceCompatibility = JavaVersion.VERSION_11
    targetCompatibility = JavaVersion.VERSION_11
  }

  buildFeatures { viewBinding = true }

  kotlinOptions { jvmTarget = "11" }
}

dependencies {
  implementation("androidx.core:core-ktx:1.10.1")
  implementation("androidx.appcompat:appcompat:1.6.1")
  implementation("com.google.android.material:material:1.9.0")
  implementation("androidx.constraintlayout:constraintlayout:2.1.4")
  implementation("androidx.navigation:navigation-fragment-ktx:2.5.3")
  implementation("androidx.navigation:navigation-ui-ktx:2.5.3")
}

// Protection plugin configuration
protectAndroid {
  // Configure protection for different build variants
  buildVariants {
    create("debug") {
      // Optional: disable plugin
      disabled = false

      // Optional: paths to keepSignatures files
      keepSignatures("../proguard.txt")

      // Optional: path to protect-android binary
      // If not specified, protect-android will be searched in plugin directory
      // or in PROTECT_ANDROID_ROOT environment variable defined directory
      protectAndroid = "../../../bin/protect-android"

      // Optional: seed to use. If not provided, random seed will be used
      seed = 42

      // Optional: path to blueprint file for each target
      // If blueprint closure is not specified, protection will be applied with zero configuration
      blueprint(apk = "../blueprint.json", aab = "../blueprint-aab.json")

      // Optional: log protection information to file
      log = "mylog-debug.txt"

      // Optional: finalizer files for protected AAR finalization
      // finalizationFiles("path/to/file.fin", "path/to/file2.fin")

      // Optional: License Ephemeral Token
      // licenseEphemeralToken = ""

      // Optional: license region, available options: Europe/NorthAmerica. NorthAmerica is the default
      // licenseRegion = "Europe"

      // Optional: sets minimum SDK version
      // forceMinSdk = 22

      // Optional: if true, adds to blueprint an signing certificate hash from
      // certificate that gradle uses to sign the app. False by default
      // addGradleSigningCertificateHash = true

      // Optional: if true, the integration with Digital.ai Continuous Testing (CT) shall be enabled
      // Switched off by default
      // enableCTIntegration = true
    }

    create("release") {
      // Optional: disable plugin
      disabled = false

      // Optional: paths to keepSignatures files
      keepSignatures("../proguard.txt")

      // Optional: path to protect-android binary
      // If not specified, protect-android will be searched in plugin directory
      // or in PROTECT_ANDROID_ROOT environment variable defined directory
      protectAndroid = "../../../bin/protect-android"

      // Optional: seed to use. If not provided, random seed will be used
      seed = 301

      // Optional: path to blueprint file for each target
      // If blueprint closure is not specified, protection will be applied with zero configuration
      blueprint(apk = "../blueprint.json", aab = "../blueprint-aab.json")

      // Optional: log protection information to file
      log = "mylog-release.txt"

      // Optional: finalizer files for protected AAR finalization
      // finalizationFiles("path/to/file.fin", "path/to/file2.fin")

      // Optional: License Ephemeral Token
      // licenseEphemeralToken = ""

      // Optional: license region, available options: Europe/NorthAmerica. NorthAmerica is the default
      // licenseRegion = "Europe"

      // Optional: sets minimum SDK version
      // forceMinSdk = 24

      // Optional: if true, adds to blueprint an signing certificate hash from
      // certificate that gradle uses to sign the app. False by default
      // addGradleSigningCertificateHash = true

      // Optional: if true, the integration with Digital.ai Continuous Testing (CT) shall be enabled
      // Switched off by default
      // enableCTIntegration = true
    }

    // if you don't need special protection configuration for your flavor/custom build,
    // you can always reuse existing protection configurations. Eg (debug, release)
    create("devRelease") { initWith(buildVariants["release"]) }
    create("devDebug") { initWith(buildVariants["debug"]) }

    create("prodRelease") { initWith(buildVariants["release"]) }
    create("prodDebug") { initWith(buildVariants["debug"]) }
  }
}
