pluginManagement {
  repositories {
    google()
    mavenCentral()
    gradlePluginPortal()
    // Relative path to a directory containing ai.digital.protectandroid plugin jar
    flatDir { dirs("../../../bin") }
  }
}
dependencyResolutionManagement {
  repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
  repositories {
    google()
    mavenCentral()
  }
}

rootProject.name = "ProtectionPluginKotlinGradleSample"

include("app")
