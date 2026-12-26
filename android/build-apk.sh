#!/usr/bin/env bash
# Build campus-klub-v3.16.0.apk without Gradle: aapt2 + javac + d8 + apksigner.
# Requires Android SDK build-tools 36 and platform android-35, JDK 17+.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SDK="${ANDROID_SDK:-${ANDROID_HOME:-${ANDROID_SDK_ROOT:-$HOME/workspace/tools/android-sdk}}}"
BT="$SDK/build-tools/36.0.0"
JAR="$SDK/platforms/android-35/android.jar"
OUT="${1:-$ROOT/campus-klub-v3.16.0.apk}"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

mkdir -p "$WORK/assets/www" "$WORK/classes" "$WORK/compiled"
mkdir -p "$WORK/assets/www/fonts"
cp "$ROOT"/fonts/*.ttf "$WORK/assets/www/fonts/" 2>/dev/null || true
for f in index.html styles.css app.js sync.js data.js config.js icon.svg icon-192.png manifest.webmanifest; do
  [ -f "$ROOT/$f" ] && cp "$ROOT/$f" "$WORK/assets/www/"
done

"$BT/aapt2" compile --dir "$ROOT/android/app/src/main/res" -o "$WORK/compiled/res.zip"
"$BT/aapt2" link -o "$WORK/app-unsigned.apk" -I "$JAR" \
  --manifest "$ROOT/android/app/src/main/AndroidManifest.xml" \
  -A "$WORK/assets" "$WORK/compiled/res.zip"

javac -source 17 -target 17 -cp "$JAR" -d "$WORK/classes" \
  "$ROOT/android/app/src/main/java/com/shawon/campusklub/MainActivity.java"
"$BT/d8" --lib "$JAR" --output "$WORK" "$WORK"/classes/com/shawon/campusklub/*.class
(cd "$WORK" && zip -q app-unsigned.apk classes.dex)

"$BT/zipalign" -f 4 "$WORK/app-unsigned.apk" "$WORK/app-aligned.apk"
# Permanent release key via environment (GitHub Actions secrets).
# Falls back to a local debug keystore when env vars are absent.
KS="${KEYSTORE_PATH:-${KEYSTORE:-$HOME/workspace/tools/debug.keystore}}"
KS_PASS="${KEYSTORE_PASSWORD:-android}"
KEY_PASS="${KEY_PASSWORD:-$KS_PASS}"
KEY_ALIAS="${KEY_ALIAS:-androiddebugkey}"
if [ ! -f "$KS" ]; then
  keytool -genkeypair -keystore "$KS" -alias androiddebugkey -keyalg RSA -keysize 2048 \
    -validity 10000 -storepass android -keypass android -dname "CN=Campus Klub"
fi
"$BT/apksigner" sign --ks "$KS" --ks-key-alias "$KEY_ALIAS" \
  --ks-pass "pass:$KS_PASS" --key-pass "pass:$KEY_PASS" \
  --out "$OUT" "$WORK/app-aligned.apk"
"$BT/apksigner" verify "$OUT"
echo "Built $OUT"
