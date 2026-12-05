#!/usr/bin/env bash
# Compile et installe la dev build Android depuis une image disque APFS rangée sur le SSD.
#
# Le SSD est en exFAT : macOS y ajoute un fichier "._nom" à côté de chaque fichier écrit, et Gradle
# échoue sur ceux de react-native-screens ("._anim is not a directory"). Le code reste sur le SSD ;
# seule la compilation se fait dans l'image (même principe que Brainrot Slayer). Metro, lui, tourne
# depuis le SSD : `npm start`.
#
# Variables facultatives : MTP_BUILD_IMAGE (chemin de l'image), ANDROID_ARCH (défaut arm64-v8a).
set -euo pipefail

PROJECT="$(cd "$(dirname "$0")/.." && pwd)"
IMAGE="${MTP_BUILD_IMAGE:-$(dirname "$(dirname "$PROJECT")")/mind-the-pot-build.sparsebundle}"
VOLUME_NAME="MindThePotBuild"
VOLUME="/Volumes/$VOLUME_NAME"
BUILD="$VOLUME/app"
PACKAGE="com.mindthepot.app"

export ANDROID_HOME="${ANDROID_HOME:-$HOME/Library/Android/sdk}"
# Le JDK d'Android Studio : d'autres JDK (23+) cassent Gradle.
JBR="/Applications/Android Studio.app/Contents/jbr/Contents/Home"
[ -d "$JBR" ] && export JAVA_HOME="$JBR"
ADB="$ANDROID_HOME/platform-tools/adb"

if ! "$ADB" get-state >/dev/null 2>&1; then
  echo "✗ Aucun appareil Android connecté. Lance l'émulateur (Android Studio › Device Manager) puis relance."
  exit 1
fi

# 1. Image APFS (40 Go maximum, elle n'occupe que l'espace utilisé), montée sans apparaître dans le Finder.
if [ ! -d "$IMAGE" ]; then
  echo "→ Création de l'image $IMAGE"
  hdiutil create -size 40g -type SPARSEBUNDLE -fs APFS -volname "$VOLUME_NAME" "$IMAGE" >/dev/null
fi
if [ ! -d "$VOLUME" ]; then
  echo "→ Montage de $VOLUME"
  hdiutil attach "$IMAGE" -nobrowse >/dev/null
fi

# 2. Copie du projet dans l'image, sans les fichiers "._*". android/ y est conservé d'une build à l'autre.
echo "→ Copie du projet dans $BUILD"
mkdir -p "$BUILD"
rsync -a --delete --exclude '._*' --exclude /android --exclude /ios --exclude /.expo --exclude /.git \
  "$PROJECT/" "$BUILD/"

# 3. Génération du projet natif (app.json et plugins) puis compilation et installation.
cd "$BUILD"
echo "→ expo prebuild"
CI=1 npx expo prebuild --platform android --no-install
echo "→ Gradle installDebug (${ANDROID_ARCH:-arm64-v8a})"
(cd android && ./gradlew installDebug -PreactNativeArchitectures="${ANDROID_ARCH:-arm64-v8a}")

# 4. L'app charge son JavaScript depuis Metro, lancé depuis le SSD.
"$ADB" reverse tcp:8081 tcp:8081 >/dev/null || true
"$ADB" shell am start -n "$PACKAGE/.MainActivity" >/dev/null || true
echo "✓ Installée. Lance Metro depuis le projet : npm start"
