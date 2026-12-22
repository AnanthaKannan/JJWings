## JJ Brain Wings


https://sites.google.com/view/jjwings-abacus-privacy-policy/home

## Version
Node: v24.14.0

### Updating the Android release version

Before each Play Store release:

1. In `android/app/build.gradle`, increase `versionCode` to a number higher than every version code already uploaded to Play Console. Never reuse a code. For example, after code `7`, use `8` (or higher if Play Console already has it).
2. Update `versionName` in the same file to the user-facing release version, such as changing `"3.0.3"` to `"3.0.4"`.
3. Keep the project package version in sync by running `npm version 3.0.4 --no-git-tag-version`. Replace `3.0.4` with the new version; this updates `package.json` and `package-lock.json`. This command does not change Android's `versionCode` or `versionName`.
4. Build the Play Store bundle with `npm run android:release:aab`. Upload `android/app/build/outputs/bundle/release/app-release.aab` to Play Console.

The APK build is available with `npm run android:release:apk` and writes `android/app/build/outputs/apk/release/app-release.apk`.

## Credential
Admin: JW001
Password: Welcome123

## Privacy policy created
https://sites.google.com/

## Build
Run `npm run android:release:apk` to build an APK, or `npm run android:release:aab` to build the Play Store bundle.

## Connect device to wifi
### verify deice connected
```adb devices
```
### connect to wifi
```
adb tcpip 5555
adb connect <phone_ip>:5555

to get the phone_ip, select the wifi network on the mobile and click on it, then scroll down to find the IP address. It should be something like 192.168.x.x
```

## Keystore
keystore.properties - android\keystore.properties
jjwings-upload-key.keystore - android\app\jjwings-upload-key.keystore
4. 


## Release details
Welcome to JJ Brainwings Abacus!

🎉 Initial release of the JJ Brainwings Abacus app.

Features:
• Access abacus learning materials and practice activities.
• View daily homework and assignments.
• Stay updated with class information and announcements.
• User-friendly interface designed for children and parents.
• Performance improvements and a smooth learning experience.

Thank you for choosing JJ Brainwings Abacus. We look forward to helping children build strong mental math skills!
