# r8-rules.pro
-dontobfuscate
-dontoptimize
-dontshrink

# Group-IB fraud-protection SDK (com.group_ib.*) is a Kotlin/coroutines library shipped
# as a bare AAR. Keep its classes and silence warnings about types R8 resolves via the
# explicitly-added kotlinx-coroutines dependency.
-keep class com.group_ib.** { *; }
-dontwarn com.group_ib.**
-dontwarn kotlinx.coroutines.**
