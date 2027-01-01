// Top-level build file where you can add configuration options common to all sub-projects/modules.
buildscript {
  dependencies {
    // Add ai.digital.protect-android plugin as a dependency
    classpath("ai.digital.protect-android:ai.digital.protect-android:1.1.0")
  }
}
plugins {
  id("com.android.application") version "8.3.0" apply false
  id("com.android.library") version "8.3.0" apply false
  id("org.jetbrains.kotlin.android") version "1.8.0" apply false
}
