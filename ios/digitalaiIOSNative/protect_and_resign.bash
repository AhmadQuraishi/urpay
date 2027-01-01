#!/bin/bash

# Accept app name as parameter (e.g., "urpay" or "urpaySIT")
APP_NAME="${1:-urpaySIT}"
# Strip a trailing .ipa extension if the caller included one (e.g. "urpaySIT.ipa")
APP_NAME="${APP_NAME%.ipa}"

# GuardIT path - can be overridden via environment variable
GUARDIT_PATH="${GUARDIT_PATH:-/Applications/AppHardeningForDesktop_15.2.0}"
PROTECT_ARM="$GUARDIT_PATH/AppHardeningForDesktop.app/Contents/engine/bin64/harden-arm"

echo "===== Starting Protect & Resign Script ====="
echo "APP_NAME is $APP_NAME"
echo "GUARDIT_PATH is $GUARDIT_PATH"

if [ ! -x "$PROTECT_ARM" ]; then
  echo "🚫 GuardIT engine not found or not executable: $PROTECT_ARM" >&2
  echo "   Point GUARDIT_PATH at an installed GuardIT version, e.g.:" >&2
  echo "   GUARDIT_PATH=/Applications/GuardIT_15.0.0 bash protect_and_resign.bash ${APP_NAME}" >&2
  exit 1
fi

FULL_PATH="$(pwd)"
IOS_PATH="$(cd .. && pwd)"
DIST_PATH="$IOS_PATH/dist"
LOG_DIR="${DIGITAL_AI_LOG_DIR:-$IOS_PATH/build/log}"
PROTECT_LOG="$LOG_DIR/guardit_${APP_NAME}.log"

echo "FULL_PATH is $FULL_PATH"
echo "DIST_PATH is $DIST_PATH"
echo "GuardIT log will be written to $PROTECT_LOG"

# cd digitalaiIOSNative

echo "Updating JSON paths..."

# macOS BSD sed requires -i ''
# Replace whatever the current input/output values are so the script is idempotent
# across runs (the placeholder only exists on the first run).
sed -i '' "s|\"input\": *\"[^\"]*\"|\"input\": \"$DIST_PATH/${APP_NAME}.ipa\"|g" blue_ios.json
sed -i '' "s|\"output\": *\"[^\"]*\"|\"output\": \"$DIST_PATH/${APP_NAME}.protected.ipa\"|g" blue_ios.json

echo "Updated blue_ios.json:"
cat blue_ios.json

INPUT_IPA="$DIST_PATH/${APP_NAME}.ipa"
BLUEPRINT="blue_ios.json"

if [ ! -f "$INPUT_IPA" ]; then
  echo "🚫 Input IPA not found: $INPUT_IPA. Aborting." >&2
  exit 1
fi

# Preflight: GuardIT aborts with "Binary 'X' not found for application 'Y'" when a
# declared target path is absent from the IPA, so validate every path up front.
echo "Preflight: checking blueprint targets against $(basename "$INPUT_IPA")..."
IPA_ENTRIES="$(unzip -Z1 "$INPUT_IPA")"

APP_BUNDLE="$(printf '%s\n' "$IPA_ENTRIES" | grep -E '^Payload/[^/]+\.app/$' | head -1)"
if [ -z "$APP_BUNDLE" ]; then
  echo "🚫 No Payload/*.app bundle found inside $INPUT_IPA. Aborting." >&2
  exit 1
fi
echo "  app bundle: $APP_BUNDLE"
printf '%s\n' "$IPA_ENTRIES" |
  grep -E "^${APP_BUNDLE}Frameworks/[^/]+\.framework/[^/]+$" |
  sed "s|^${APP_BUNDLE}|    |" |
  sort

MISSING_ENABLED=""
MISSING_DISABLED=""
while IFS='|' read -r TARGET_NAME TARGET_DISABLED TARGET_PATH; do
  [ -z "$TARGET_PATH" ] && continue
  if printf '%s\n' "$IPA_ENTRIES" | grep -qxF "$TARGET_PATH"; then
    continue
  fi
  if [ "$TARGET_DISABLED" = "true" ]; then
    MISSING_DISABLED="${MISSING_DISABLED}  - ${TARGET_NAME}: ${TARGET_PATH}"$'\n'
  else
    MISSING_ENABLED="${MISSING_ENABLED}  - ${TARGET_NAME}: ${TARGET_PATH}"$'\n'
  fi
done < <(
  awk '
    /^[[:space:]]*"targets"[[:space:]]*:[[:space:]]*{/ { in_targets = 1 }
    !in_targets { next }
    match($0, /^[[:space:]]*"[^"]+"[[:space:]]*:[[:space:]]*{/) {
      name = substr($0, RSTART, RLENGTH)
      gsub(/[[:space:]":{]/, "", name)
      disabled = "false"
      next
    }
    /"disable"[[:space:]]*:[[:space:]]*true/ { disabled = "true"; next }
    match($0, /"path"[[:space:]]*:[[:space:]]*"[^"]*"/) {
      path = substr($0, RSTART, RLENGTH)
      sub(/^"path"[[:space:]]*:[[:space:]]*"/, "", path)
      sub(/"$/, "", path)
      print name "|" disabled "|" path
    }
  ' "$BLUEPRINT"
)

if [ -n "$MISSING_DISABLED" ]; then
  echo "  ⚠️  Disabled targets not present in the IPA (remove them from $BLUEPRINT):"
  printf '%s' "$MISSING_DISABLED"
fi

if [ -n "$MISSING_ENABLED" ]; then
  echo "🚫 Enabled targets not present in $INPUT_IPA. Aborting." >&2
  printf '%s' "$MISSING_ENABLED" >&2
  exit 1
fi

echo "Running DigitalAI Protect..."
"$PROTECT_ARM" \
  -input blue_ios.json \
  -log "$PROTECT_LOG" \
  -license-ephemeral-token "$DIGITAL_AI_TOKEN" \
  -license-region NorthAmerica
PROTECT_STATUS=$?
if [ "$PROTECT_STATUS" -ne 0 ]; then
  echo "🚫 DigitalAI Protect failed (exit ${PROTECT_STATUS}). Aborting." >&2
  echo "   GuardIT log: $PROTECT_LOG" >&2
  echo "   Engine errors such as 3950 are usually a cascade; look above them for the" >&2
  echo "   first 'GuardIT error: <code>' line (e.g. 2954 undecodable instruction," >&2
  echo "   31201 image mapping failure) which is the actual cause." >&2
  exit "$PROTECT_STATUS"
fi

if [ ! -f "$DIST_PATH/${APP_NAME}.protected.ipa" ]; then
  echo "🚫 Protected IPA not found: $DIST_PATH/${APP_NAME}.protected.ipa. Aborting." >&2
  exit 1
fi

echo "Resigning IPA..."
./resign_ipa.sh "$DIST_PATH/${APP_NAME}.protected.ipa"
RESIGN_STATUS=$?
if [ "$RESIGN_STATUS" -ne 0 ]; then
  echo "🚫 Resigning failed (exit ${RESIGN_STATUS}). Aborting." >&2
  exit "$RESIGN_STATUS"
fi

# The resign step writes <name>_resigned.ipa next to the input IPA.
RESIGNED_IPA="$DIST_PATH/${APP_NAME}.protected_resigned.ipa"
if [ ! -f "$RESIGNED_IPA" ]; then
  echo "🚫 Resigned IPA not produced: $RESIGNED_IPA. Aborting." >&2
  exit 1
fi
echo "✅ Resigned IPA ready: $RESIGNED_IPA"

cd ../..

echo "===== Done ====="
