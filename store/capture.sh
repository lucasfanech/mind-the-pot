#!/bin/bash
# Captures brutes pour Google Play : 8 écrans × 6 langues, téléphone puis tablette.
#
# Prérequis : émulateur Android lancé, build de dev installée (npm run android), Metro lancé (npm start),
# et le « mode capture » temporaire actif dans src/app/_layout.tsx (jeu d'exemples rechargé dans chaque
# langue, Mind the Pot+ simulé pour masquer les pubs de test, LogBox masqué). Ce mode ne doit jamais
# être commité : il est retiré juste après les captures.
#
#   bash store/capture.sh            # téléphone + tablette, toutes les langues
#   bash store/capture.sh phone fr   # un appareil, une langue
#
# Sorties : store/raw/<phone|tablet>/<langue>/<n>-<écran>.jpg (JPEG q90).
set -u
cd "$(dirname "$0")/.." || exit 1

ADB="${ADB:-$HOME/Library/Android/sdk/platform-tools/adb}"
PKG=com.mindthepot.app
# Un seul appareil visé, même si d'autres émulateurs tournent : ANDROID_SERIAL=emulator-5554 pour choisir.
if [ -z "${ANDROID_SERIAL:-}" ]; then
  ANDROID_SERIAL=$("$ADB" devices | awk 'NR > 1 && $2 == "device" { print $1; exit }')
fi
export ANDROID_SERIAL
echo "Appareil : $ANDROID_SERIAL"
DEVICES="${1:-phone tablet}"
LANGS="${2:-fr en es it de pt}"
TMP=$(mktemp -d)

locale_of() { case $1 in fr) echo fr-FR ;; en) echo en-US ;; es) echo es-ES ;; it) echo it-IT ;; de) echo de-DE ;; pt) echo pt-BR ;; esac; }

# Barre d'état propre : 9:41, batterie pleine, pas d'icône de notification ; navigation par gestes
# (une fine barre au lieu des trois boutons gris).
NAV=com.android.internal.systemui.navbar
demo_on() {
  "$ADB" shell cmd overlay enable-exclusive --category "$NAV.gestural"
  "$ADB" shell settings put global sysui_demo_allowed 1
  for c in "enter" "clock -e hhmm 0941" "battery -e level 100 -e plugged false" \
           "network -e wifi show -e level 4 -e mobile hide" "notifications -e visible false"; do
    # shellcheck disable=SC2086
    "$ADB" shell am broadcast -a com.android.systemui.demo -e command $c >/dev/null
  done
}
demo_off() {
  "$ADB" shell am broadcast -a com.android.systemui.demo -e command exit >/dev/null
  "$ADB" shell cmd overlay enable-exclusive --category "$NAV.${NAV_AFTER:-threebutton}"
}

# Attentes multipliées par $W : la tablette (1600x2560) rend plus lentement sur l'émulateur.
W=1
open_url() { "$ADB" shell am start -W -a android.intent.action.VIEW -d "$1" "$PKG" >/dev/null 2>&1; sleep $(( ${2:-3} * W )); }

# Touche le premier élément dont le texte est exactement $1 (uiautomator).
tap_text() {
  "$ADB" shell uiautomator dump /data/local/tmp/ui.xml >/dev/null 2>&1
  local b
  b=$("$ADB" shell cat /data/local/tmp/ui.xml | grep -oE "text=\"$1\"[^>]*bounds=\"[^\"]*\"" | head -1 | grep -oE 'bounds="[^"]*"' | grep -oE '[0-9]+' | tr '\n' ' ')
  if [ -z "$b" ]; then echo "  ! « $1 » introuvable" >&2; return 1; fi
  # shellcheck disable=SC2086
  set -- $b
  "$ADB" shell input tap $(( ($1 + $3) / 2 )) $(( ($2 + $4) / 2 ))
  sleep $(( ${TAP_WAIT:-3} * W ))
}

shot() {
  mkdir -p "$(dirname "$1")"
  "$ADB" exec-out screencap -p > "$TMP/s.png"
  sips -s format jpeg -s formatOptions 90 "$TMP/s.png" --out "$1" >/dev/null
  echo "  $1"
}

capture_lang() {
  local dev=$1 lang=$2 dir="store/raw/$1/$2"
  echo "$dev / $lang"
  # Langue de l'app (Android 13+) puis démarrage à froid : le mode capture recharge les exemples.
  "$ADB" shell cmd locale set-app-locales "$PKG" --locales "$(locale_of "$lang")"
  "$ADB" shell am force-stop "$PKG"
  "$ADB" shell monkey -p "$PKG" -c android.intent.category.LAUNCHER 1 >/dev/null 2>&1
  sleep $(( 18 * W ))

  open_url "mindthepot:///" 4
  shot "$dir/1-today.jpg"
  # La carte « À vérifier maintenant » (Monstera, arrosage du jour) ouvre « Vérifie la terre ».
  tap_text "Monstera Deliciosa" && shot "$dir/2-check.jpg"
  open_url "mindthepot://plantes" 3
  tap_text "Monstera Deliciosa" && shot "$dir/3-plant.jpg"
  open_url "mindthepot://catalogue/monstera" 4
  shot "$dir/4-species.jpg"
  open_url "mindthepot://calendrier" 4
  shot "$dir/5-calendar.jpg"
  open_url "mindthepot://suivi" 4
  shot "$dir/6-stats.jpg"
  open_url "mindthepot://guides" 4
  shot "$dir/7-guides.jpg"
  open_url "mindthepot://plant-sitter" 4
  shot "$dir/8-sitter.jpg"
}

demo_on
for dev in $DEVICES; do
  W=1
  if [ "$dev" = tablet ]; then W=${TABLET_SLOW:-2}; "$ADB" shell wm size 1600x2560; "$ADB" shell wm density 320; sleep 4; fi
  for lang in $LANGS; do capture_lang "$dev" "$lang"; done
  if [ "$dev" = tablet ]; then "$ADB" shell wm size reset; "$ADB" shell wm density reset; sleep 3; fi
done
"$ADB" shell cmd locale set-app-locales "$PKG" --locales ""
demo_off
rm -rf "$TMP"
find store -name '._*' -type f -delete 2>/dev/null
echo "Captures terminées."
