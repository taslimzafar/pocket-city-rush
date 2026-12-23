#!/bin/bash
set -eu
cd android/bundle
mkdir -p src/main/{java,assets}
cp ../Game.java src/main/java/
cp ../../index.html src/main/assets/
sed -E 's/ package="[^"]*"//; /<uses-sdk/d' ../AndroidManifest.xml > src/main/AndroidManifest.xml
gradle --no-daemon bundleRelease
cp build/outputs/bundle/release/*.aab ../../dist/Skyline-unsigned.aab
unzip -t ../../dist/Skyline-unsigned.aab
