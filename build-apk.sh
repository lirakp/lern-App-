#!/usr/bin/env bash
# Baut die Android-APK aus dist/index.html + android/
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
SDK=/usr/lib/android-sdk/platforms/android-23/android.jar
B="$ROOT/build"; A="$ROOT/android"
rm -rf "$B"; mkdir -p "$B"/{gen,obj,assets/www}
cp "$ROOT/dist/index.html" "$B/assets/www/index.html"
aapt package -f -m -J "$B/gen" -M "$A/AndroidManifest.xml" -S "$A/res" -I "$SDK"
javac -nowarn -source 8 -target 8 -Xlint:-options -encoding UTF-8 -classpath "$SDK" -d "$B/obj" \
  $(find "$A/src" "$B/gen" -name '*.java')
dalvik-exchange --dex --output="$B/classes.dex" "$B/obj"
aapt package -f -M "$A/AndroidManifest.xml" -S "$A/res" -A "$B/assets" -I "$SDK" -0 arsc -F "$B/app.unaligned.apk"
( cd "$B" && aapt add app.unaligned.apk classes.dex >/dev/null )
zipalign -p -f 4 "$B/app.unaligned.apk" "$B/app.aligned.apk"
KS="$ROOT/android/release.keystore"
if [ ! -f "$KS" ]; then
  keytool -genkeypair -keystore "$KS" -storepass lernabenteuer -keypass lernabenteuer -alias app \
    -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Lernabenteuer, O=Ascheron, C=DE" >/dev/null 2>&1
fi
OUT="$ROOT/dist/Lernabenteuer-Ascheron.apk"
apksigner sign --ks "$KS" --ks-pass pass:lernabenteuer --key-pass pass:lernabenteuer --ks-key-alias app \
  --out "$OUT" "$B/app.aligned.apk"
apksigner verify --print-certs "$OUT" | head -1
ls -la "$OUT"
