#!/bin/bash
set -eu
sdk="$ANDROID_HOME/platforms/android-35/android.jar"
export PATH="$ANDROID_HOME/build-tools/35.0.0:$PATH"
mkdir -p dist/apk/{assets,classes}
cp index.html dist/apk/assets/
cd dist/apk
javac --release 8 -classpath "$sdk" -d classes ../../android/Game.java
d8 --lib "$sdk" --min-api 26 --output . classes/io/github/taslimzafar/pocketcityrush/*.class
dexdump classes.dex > dex.txt
grep -Fq 'Game$1;' dex.txt
aapt package -f -M ../../android/AndroidManifest.xml -I "$sdk" -S ../../android/res -A assets -F raw.apk
aapt add raw.apk classes.dex
zipalign -f 4 raw.apk aligned.apk
keytool -genkeypair -keystore debug.jks -storepass android -keypass android -alias test -dname CN=Debug -keyalg RSA -validity 365
apksigner sign --ks debug.jks --ks-pass pass:android --out Rush.apk aligned.apk
apksigner verify Rush.apk
