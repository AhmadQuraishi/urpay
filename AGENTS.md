Project Overview
Project Name: urpay consumer
Stack: React Native (0.72.4), TypeScript/Flow Hybrid, Redux, TanStack Query.
Domain: Fintech / Digital Wallet.
Criticality: High (Handles financial transactions, PII, and sensitive authentication).
Technical Stack & Patterns

1. Language & Typing

Hybrid Typing: The project uses both TypeScript (.ts, .tsx) and Flow (.js). 
Preference: Use TypeScript for all new files and components. When modifying existing Flow files, maintain consistency unless a full migration to TS is requested.
Linting: Follow .eslintrc.js and Prettier configurations. Run yarn format and yarn eslintCheck before committing.

2. State Management & Data Fetching

Server State: Use @tanstack/react-query for API calls, caching, and synchronization.
Global State: Use redux and react-redux for app-wide state (e.g., user session, global settings).
API Client: Use axios for network requests.

3. Navigation & UI

Navigation: @react-navigation (Native Stack, Bottom Tabs, Drawer).
UI Components: Use the internal design system @neoleap/urpay-components.
Forms: Use formik for form state and yup for validation.
Styling: Follow existing theme patterns. Use react-native-responsive-screen for layout consistency.

4. Storage & Security (CRITICAL)

Secure Storage: Use react-native-keychain for tokens, PINs, and sensitive keys. Never store secrets in AsyncStorage or MMKV.
Fast Storage: Use react-native-mmkv for non-sensitive local caching.
Security Tooling: 
jail-monkey: Used for root/jailbreak detection.
react-native-ssl-public-key-pinning: Used for certificate pinning.
react-native-rsa-native & react-native-sha256: Used for cryptographic operations.


Constraint: Never suggest disabling SSL pinning, bypassing jailbreak detection, or logging PII/Tokens in production.

5. Observability & App Shielding

Performance Monitoring: Integrated with Dynatrace (@dynatrace/react-native-plugin). 
Note: The project has a specific script yarn instrumentDynatrace that must be handled carefully during build processes.


App Security/Shielding: Integrated with Digital.ai (see digitalAi and digitalaiAndroidNative directories). 
This is used for advanced application hardening. Any changes to the native build process or obfuscation settings must be reviewed to avoid breaking Digital.ai shielding.



6. Native Integration & Build Pipeline

Custom Build Step: The project uses a critical preBuild step (custom_files/build.bash). yarn preBuild must be run before any native build or after adding native dependencies.
Dependency Patching: The project uses patch-package. Before suggesting a library update, check the patches/ directory to see if the current version has critical local fixes.
iOS: CocoaPods managed. Check ios/ directory for entitlements and Info.plist.
Android: Gradle managed. Check android/ directory for AndroidManifest.xml and build variants.

Development Workflow
Common Commands

Install: yarn installLib (includes pod install).
Start: yarn start or yarn startWithClean.
Run: yarn ios or yarn android.
Test: yarn test (Jest).
Build: yarn build:ios or yarn build:android.
Clean: yarn cleanBuild (The "nuclear" option for build issues).
Translations: Use yarn sync-translations to pull latest strings via the GSUtil script.

Testing Strategy

Unit/Integration: Jest and @testing-library/jest-native.
Requirement: New business logic or security-sensitive changes must include corresponding tests in __tests__ or adjacent .test.ts files.

AI Agent Guidelines

Repository First: Always check package.json and existing src/ patterns before suggesting a new library.
Security First: If a change affects authentication, payments, data storage, or App Shielding (Digital.ai), flag it as Security Sensitive and recommend a manual review by the security lead.
Native Impact: When suggesting a library, explicitly state if it requires pod install, yarn preBuild, or changes to AndroidManifest.xml/Info.plist.
Consistency: Match the existing folder structure in src/. Do not introduce new architectural patterns without explicit instruction.
PII Hygiene: Ensure no sensitive data is passed to console.log, Dynatrace custom events, or Firebase analytics.