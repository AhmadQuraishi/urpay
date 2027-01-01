cd ..
PROJECT_PATH="$(cd "$(dirname "$1")" && pwd)"

osascript <<EOF
tell application "Terminal"
    do script "cd $PROJECT_PATH; pwd; /Applications/GuardIT_14.3.0/GuardIT.app/Contents/engine/bin64/protect-arm -input $PROJECT_PATH/dist/urpaySIT.ipa -disable-build-version-suffix"
end tell
EOF
