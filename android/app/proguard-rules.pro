# Add project specific ProGuard rules here.
# By default, the flags in this file are appended to flags specified
# in /usr/local/Cellar/android-sdk/24.3.3/tools/proguard/proguard-android.txt
# You can edit the include path and order by changing the proguardFiles
# directive in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# Add any project specific keep options here:

# React Native Config reads BuildConfig reflectively at runtime.
-keep class com.jjwings.BuildConfig { *; }

# PDFBox references this optional decoder, which is not used for HTML-to-PDF generation.
-dontwarn com.gemalto.jp2.JP2Decoder
