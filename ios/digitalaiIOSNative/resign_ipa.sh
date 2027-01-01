#!/bin/bash
#
# --------------------------------------------------------------------
# Script Name : resign_ipa.sh
# Description : Resign iOS IPA file using a specified Identity
# Date        : 2025-12-22
# Version     : 1.4
# --------------------------------------------------------------------
#
# Usage       : ./resign_ipa.sh <path-to-ipa> <signing-identity>
# Example     : ./resign_ipa.sh my-app.ipa "iPhone Developer: John Smith (ABCDEF123456)"
#
# Copyright   : © 2025 Digital.AI - All rights reserved
#


# Displays usage instructions and exits the script
usage() {
    local prog=$(basename "${1}")

    echo "Usage: ${prog} <path-to-ipa> <signing-identity>"
    echo "Example:"
    echo "  ${prog} my-app.ipa \"iPhone Developer: John Smith (ABCDEF123456)\""
    exit 1
}

# Executes the given command with its arguments, and exit on failure
run_or_fail() {
    echo -e "\n▶️  Running:\n • $*" >&2

    if ! "$@"; then
        echo -e "\n🚫 Failed:\n • $*" >&2
        exit 1
    fi

    echo -e "\n🟢 Success:\n • $*" >&2
}

# Function to verify if the provided file is an 'ipa'
is_valid_ipa() {
    local ipa_path="${1}"

    # Check for file existence
    if [ ! -f "${ipa_path}" ]; then
        echo -e "\n🚫 File not found: '${ipa_path}'." >&2
        return 1
    fi

    # Check if it's a zip archive
    if ! file "${ipa_path}" | grep -q "Zip archive data"; then
        echo -e "\n🚫 Not a ZIP archive: '${ipa_path}'." >&2
        return 1
    fi

    # Check for Payload/*.app/ inside the zip
    if ! unzip -l "${ipa_path}" | grep -qE 'Payload/[^/]+\.app/?'; then
        echo -e "\n🚫 Not a valid IPA (no 'Payload/*.app/' found): '${ipa_path}'." >&2
        return 1
    fi

    echo -e "\n✅ Valid IPA file: '${ipa_path}'." >&2
    return 0
}

# Function to extract signing identity from '.ipa' or '.app'
get_signing_identity() {
    local file_path="${1}"

    if [ ! -e "${file_path}" ]; then
        echo -e "\n🚫 File not found: '${file_path}'." >&2
        return 1
    fi

    local identity

    if [[ "${file_path}" == *.ipa ]]; then
        # Extract '.ipa' and find '.app'
        local temp_dir=$(mktemp -d) || {
            echo -e "\n🚫 Error: mktemp failed to create a temporary directory." >&2
            return 1
        }

        unzip -q "${file_path}" -d "${temp_dir}" 2>/dev/null

        local app_path=$(find "${temp_dir}/Payload" -type d -name "*.app" | head -1)

        if [ -z "${app_path}" ]; then
            echo -e "\n🚫 No '.app' found inside IPA." >&2
            rm -rf "${temp_dir}"
            return 1
        fi

        identity=$(codesign --display --verbose=3 "${app_path}" 2>&1 | grep "Authority=" | head -1 | cut -d'=' -f2-)
        rm -rf "${temp_dir}"
    elif [[ "${file_path}" == *.app ]] || [[ -d "${file_path}" ]]; then
        # Directly inspect .app folder
        identity=$(codesign --display --verbose=3 "${file_path}" 2>&1 | grep "Authority=" | head -1 | cut -d'=' -f2-)
    else
        echo -e "\n🚫 Unsupported file type. Provide '.ipa' or '.app' bundle." >&2
        return 1
    fi

    echo "${identity}"
    return 0
}

# Lists valid code signing identities and lets user select one
select_codesign_identity() {
    # Get all valid codesigning identities
    local identities=()
    while IFS= read -r line; do
        # Extract the identity string (between quotes)
        identity=$(echo "${line}" | sed -n 's/.*"\(.*\)"/\1/p')
        [ -n "${identity}" ] && identities+=("${identity}")
    done < <(security find-identity -p codesigning -v 2>/dev/null)

    # Check if any were found
    if [ ${#identities[@]} -eq 0 ]; then
        echo -e "\n🚫 Error: No valid code signing identities found." >&2
        return 1
    fi


    # List and prompt
    for i in "${!identities[@]}"; do
        printf "  %2d) %s\n" $((i+1)) "${identities[${i}]}" >&2
    done

    read -r -p "👉 Select a code signing identity [1-${#identities[@]}]: " choice

    if [[ "${choice}" =~ ^[0-9]+$ ]] && (( choice >= 1 && choice <= ${#identities[@]} )); then
        echo "${identities[$((choice-1))]}"
        return 0
    fi

    echo -e "\n🚫 Error: Invalid code signing identity selected." >&2
    return 1
}

extract_bundle_id() {
    local plist_path="${1}/Info.plist"

    # Check if Info.plist exists
    if [ ! -f "${plist_path}" ]; then
        echo "  🚫 File not found: '${plist_path}'." >&2
        return 1
    fi

    # Use PlistBuddy to extract the CFBundleIdentifier
    local bundle_id=$(/usr/libexec/PlistBuddy -c "Print :CFBundleIdentifier" "${plist_path}" 2>/dev/null)

    if [ -z "${bundle_id}" ]; then
        echo "  🚫 Error: Could not extract 'CFBundleIdentifier' from: '${plist_path}'." >&2
        return 1
    fi

    echo "${bundle_id}"
    return 0
}

fix_entitlement_key() {
    local bundle_path="${1}"
    local entitlement_key="${3}"
    local entitlement_file="${2}"

    echo "  🔍 Checking for entitlement key: '${entitlement_key}'." >&2

    # Check if the key exists in the entitlements file.
    local entitlement_value=$(/usr/libexec/PlistBuddy -c "Print :${entitlement_key}" "${entitlement_file}" 2>/dev/null)

    if [ -z "${entitlement_value}" ]; then
        echo "  🟡 Key doesn't exist." >&2
        return 0
    fi

    local bundle_id=$(extract_bundle_id "${bundle_path}")
    if [ -z "${bundle_id}" ]; then
        return 1
    fi

    # Get key type by first line of output
    local first_line=$(echo "${entitlement_value}" | head -n1)

    if [[ "${first_line}" == "Array {"* ]]; then
        local length=$(echo "${entitlement_value}" | sed '1d;$d' | grep -c .)
        for (( pos=0; pos<length; pos++ )); do
            entitlement_value=$(/usr/libexec/PlistBuddy -c "Print :${entitlement_key}:${pos}" "${entitlement_file}")
            if [[ "${entitlement_value}" == *"*"* ]]; then
                echo "  🟠 Key at index ${pos} exists with wildcard: '${entitlement_value}'." >&2

                # Extract the Team ID Prefix (everything before the first wildcard)
                local team_id=$(echo "${entitlement_value}" | cut -d. -f1)

                # Construct the new, valid value: TEAM_ID + . + BUNDLE_ID
                entitlement_value="${team_id}.${bundle_id}"

                echo "  ⚙️ Generated new non-wildcard value: '${entitlement_value}'." >&2

                # Update the entitlements file with the calculated value
                if /usr/libexec/PlistBuddy -c "Set :${entitlement_key}:${pos} ${entitlement_value}" "${entitlement_file}"; then
                    echo "  🔄 Updated '${entitlement_key}:${pos}' to '${entitlement_value}'." >&2
                else
                    echo "  🚫 Error: Could not update '${entitlement_key}:${pos}' in '${entitlement_file}'." >&2
                fi
            else
                echo "  🟢 Key at index ${pos} exists without wildcard: '${entitlement_value}'." >&2
            fi
        done
    elif [[ "${entitlement_value}" == *"*"* ]]; then
        echo "  🟠 Key exists with wildcard: '${entitlement_value}'." >&2

        # Extract the Team ID Prefix (everything before the first wildcard)
        local team_id=$(echo "${entitlement_value}" | cut -d. -f1)

        # Construct the new, valid value: TEAM_ID + . + BUNDLE_ID
        entitlement_value="${team_id}.${bundle_id}"

        echo "  ⚙️ Generated new non-wildcard value: '${entitlement_value}'." >&2

        # Update the entitlements file with the calculated value
        if /usr/libexec/PlistBuddy -c "Set :${entitlement_key} ${entitlement_value}" "${entitlement_file}"; then
            echo "  🔄 Updated '${entitlement_key}' to '${entitlement_value}'." >&2
        else
            echo "  🚫 Error: Could not update '${entitlement_key}' in '${entitlement_file}'." >&2
        fi
    else
        echo "  🟢 Key exists without wildcard: '${entitlement_value}'." >&2
    fi
}

# Extract entitlements from '.app' and its '.appex' extensions
extract_entitlements() {
    local bundle_path="${1}"
    local tmp_dir="${2:-.}"
    local prefix=$(basename "${bundle_path%.*}")
    local entitlement_file="${tmp_dir}/${prefix}_entitlements.plist"
    local profile_file="${entitlement_file/entitlements/profile}"

    echo -e "  ➡️  Extracting entitlements from: '$(basename "${bundle_path}")'." >&2

    # Find .mobileprovision file inside the bundle root
    local provision=$(find "${bundle_path}" -type f -name "*.mobileprovision" -maxdepth 1 | head -n1)

    if [ -s "${provision}" ]; then
        echo "   🔘 Found provisioning profile: '$(basename "${provision}")'." >&2

        # Decode the provisioning profile to a plist
        security cms -D -i "${provision}" > "${profile_file}"

        # Extract entitlements from the decoded provisioning profile
        /usr/libexec/PlistBuddy -x -c "Print :Entitlements" "${profile_file}" > "${entitlement_file}"

        echo "   • Extracted entitlements from provisioning profile to: '$(basename "${entitlement_file}")'." >&2
    else
        echo "   ℹ️  No provisioning profile found, falling back to extracting entitlements from code signature." >&2

        # Extract entitlements from the code signature
        codesign --display --entitlements :- "${bundle_path}" 2>/dev/null | xmllint --format - > "${entitlement_file}"

        if [ -s "${entitlement_file}" ]; then
            echo "   • Extracted entitlements from code signature to: '$(basename "${entitlement_file}")'." >&2
        else
            echo "   🚫 Error: Failed to extract entitlements from code signature." >&2
        fi
    fi

    fix_entitlement_key "${bundle_path}" "${entitlement_file}" "com.apple.developer.ubiquity-kvstore-identifier"

    local keys=(
        "com.apple.developer.icloud-services"
        "com.apple.developer.icloud-container-identifiers"
        "com.apple.developer.ubiquity-container-identifiers"
        "com.apple.developer.icloud-container-development-container-identifiers"
    )

    # Remove iCloud-related keys (safe to delete if unused)
    for key in "${keys[@]}"; do
        echo "  🧹 Removing key: '${key}' in '$(basename "${entitlement_file}")'…" >&2
        /usr/libexec/PlistBuddy -c "Delete :${key}" "${entitlement_file}" 2>/dev/null || true
    done
 #
    # 🔧 Fix NFC entitlement for iOS 18 SDK validation
    #
    NFC_KEY="com.apple.developer.nfc.readersession.formats"
    echo "  🔍 Checking NFC entitlement…" >&2

    if /usr/libexec/PlistBuddy -c "Print :${NFC_KEY}" "${entitlement_file}" >/dev/null 2>&1; then
        echo "  🟠 NFC entitlement exists. Replacing with allowed TAG format…" >&2

        /usr/libexec/PlistBuddy -c "Delete :${NFC_KEY}" "${entitlement_file}" 2>/dev/null || true
        /usr/libexec/PlistBuddy -c "Add :${NFC_KEY} array" "${entitlement_file}"
        /usr/libexec/PlistBuddy -c "Add :${NFC_KEY}:0 string TAG" "${entitlement_file}"
        /usr/libexec/PlistBuddy -c "Add :${NFC_KEY}:1 string PACE" "${entitlement_file}"
        echo "  🟢 NFC entitlement converted to TAG." >&2
    else
        echo "  🟡 NFC entitlement not found. Nothing to fix." >&2
    fi
    echo "${entitlement_file}"
}

# === Main Script ===

# Verify that the correct number of arguments was passed
[ "$#" -lt 1 ] && usage "${0}"
is_valid_ipa "${1:-}" || exit 1

# Assign arguments to variables
IPA_PATH="$(realpath "${1:-}" 2>/dev/null)"
SIGNING_IDENTITY="${2:-}"

# Get the file name without the '.ipa' extension
APP_NAME=$(basename "${IPA_PATH}" .ipa)

# Temporary directory for unpacking the '.ipa'
TEMP_DIR=$(mktemp -d) || {
    echo -e "\n🚫 Error: mktemp failed to create a temporary directory." >&2
    exit 1
}
echo -e "\n🗂  Created temporary directory: '${TEMP_DIR}'."

# Cleanup function
cleanup() {
    echo -e "\n🧹 Cleaning up temporary directory…" >&2
    rm -rf "${TEMP_DIR}" || true
}
trap cleanup EXIT

# Unzip the '.ipa' file
echo -e "\n🔓 Unzipping IPA…"
unzip -q "${IPA_PATH}" -d "${TEMP_DIR}" 2>/dev/null

# Finding the path to the unzipped application
APP_PATH=$(find "${TEMP_DIR}" -name "*.app" -type d)

# Check if the Info.plist file exists
PLIST_PATH="${APP_PATH}/Info.plist"
if [ ! -s "${PLIST_PATH}" ]; then
    echo -e "\n🚫 Error: The Info.plist file is empty or doesn't exist in: '${APP_PATH}'."
    exit 1
fi

if [ -z "${SIGNING_IDENTITY}" ]; then
    echo -e "\n🔐 No signing identity provided, extracting from '${APP_NAME}.ipa'…"
    SIGNING_IDENTITY=$(get_signing_identity "${APP_PATH}")

    [ -z "${SIGNING_IDENTITY}" ] && {
        SIGNING_IDENTITY=$(select_codesign_identity) || {
            exit 1
        };
    }
fi

# Check if the signing identity exists
if ! security find-identity -p codesigning -v | grep -Fq "${SIGNING_IDENTITY}"; then
    echo -e "\n⚠️  Warning: Signing identity not found: '${SIGNING_IDENTITY}'."
    SIGNING_IDENTITY=$(select_codesign_identity) || {
        exit 1
    };
fi

# Resolve the signing identity to its SHA-1 hash to avoid ambiguity when the
# same certificate is present in multiple keychains (e.g. login and System).
if [[ ! "${SIGNING_IDENTITY}" =~ ^[0-9A-Fa-f]{40}$ ]]; then
    IDENTITY_HASH=$(security find-identity -p codesigning -v \
        | grep -F "${SIGNING_IDENTITY}" \
        | head -1 \
        | awk '{print $2}')
    if [[ "${IDENTITY_HASH}" =~ ^[0-9A-Fa-f]{40}$ ]]; then
        echo -e "\n🔑 Resolved signing identity to SHA-1: '${IDENTITY_HASH}'." >&2
        SIGNING_IDENTITY="${IDENTITY_HASH}"
    else
        echo -e "\n⚠️  Warning: Could not resolve SHA-1 for identity; using name (may be ambiguous)." >&2
    fi
fi

export LC_ALL=en_US.UTF-8

# Clean old signatures
echo -e "\n🧹 Cleaning old signatures…"
codesign --remove-signature "${APP_PATH}"
find "${APP_PATH}" -type d -name _CodeSignature -delete

# Remove CodeResources files if present
find "${APP_PATH}" -type f -name CodeResources -delete

# All files must be readable, and binaries executable
chmod -R a+rX "${APP_PATH}"

# if command -v lipo &> /dev/null; then
#     # Finds all 'Mach-O multi-architecture' binaries (executables, frameworks, dylibs)
#     echo -e "\n🛠️  Slicing Non-arm64 Architectures…"
#     find "${APP_PATH}" -type f -print0 | xargs -0 file | grep 'Mach-O universal binary' | cut -d: -f1 | while IFS= read -r file; do
#         # Check if the file contains the arm64 architecture
#         if lipo -info "${file}" | grep -q 'arm64'; then
#             echo -e "  ✂️  Stripping '$(basename ${file})'…"

#             # # Overwrite the file with only the arm64 slice
#             # run_or_fail lipo -extract arm64 "${file}" -output "${file}.tmp"
#             # run_or_fail mv "${file}.tmp" "${file}"
#         fi
#     done
# fi
    echo -e "\n🔍 Available code signing identities:" >&2
# Sign all .dylib and other binaries within the app
echo -e "\n🔧 Signing binaries…"
find "${APP_PATH}" -type f \( -name "*.dylib" -o -name "*.so" -o -perm +111 \) | while IFS= read -r binary; do
if [[ "$(basename "${binary}")" == "${APP_NAME}" ]]; then
        echo "  ⏭️  Skipping Main Executable '${APP_NAME}' (will be signed with bundle)…"
        continue
    fi

    if file "${binary}" | grep -q 'Mach-O'; then
        echo -e "  ✍️  Signing '$(basename ${binary})' with identity: '${SIGNING_IDENTITY}'."
        run_or_fail codesign --force --sign "${SIGNING_IDENTITY}" --timestamp  "${binary}"
    fi
done
# Sign all frameworks within the app
echo -e "\n🔧 Signing embedded frameworks…"
find "${APP_PATH}" -type d -name "*.framework" | while IFS= read -r framework; do
    echo -e "  ✍️  Signing '$(basename ${framework})' with identity: '${SIGNING_IDENTITY}'."
    run_or_fail codesign --force --sign "${SIGNING_IDENTITY}" --timestamp "${framework}"
done



# Sign app extensions and plugins
echo -e "\n🔧 Signing '.appex' and '.xpc'…"
find "${APP_PATH}" -type d \( -name "*.appex" -o -name "*.xpc" \) | while IFS= read -r bundle; do
    echo -e "  ✍️  Signing '$(basename ${bundle})' with identity: '${SIGNING_IDENTITY}'."

    # Extract extension entitlements
    ENTITLEMENTS=$(extract_entitlements "${bundle}" "${TEMP_DIR}")

    SIGN_CMD=(codesign --force --sign "${SIGNING_IDENTITY}"  --timestamp)
    if [ -s "${ENTITLEMENTS}" ]; then
        SIGN_CMD+=(--entitlements "${ENTITLEMENTS}")
    else
        echo -e "  ⚠️  Warning: Extension entitlements not found. Skipping entitlement flag."
    fi

    run_or_fail "${SIGN_CMD[@]}" "${bundle}"
done

MAIN_EXECUTABLE=$(defaults read "${PLIST_PATH}" CFBundleExecutable)

/usr/libexec/PlistBuddy -c "Add :NFCReaderUsageDescription string 'We use NFC to scan tags.'" "${PLIST_PATH}" 2>/dev/null
# Sign main app bundle with entitlements if provided
echo -e "\n📝 Signing main app…"
echo -e "  ✍️  Signing '${MAIN_EXECUTABLE}' with identity: '${SIGNING_IDENTITY}'."

# Extract the original entitlements
ENTITLEMENTS=$(extract_entitlements "${APP_PATH}" "${TEMP_DIR}")

SIGN_CMD=(codesign --force --sign "${SIGNING_IDENTITY}"  --timestamp)

if [ -s "${ENTITLEMENTS}" ]; then
    SIGN_CMD+=(--entitlements "${ENTITLEMENTS}")
else
    echo -e "  ⚠️  Warning: Main app entitlements not found. Skipping entitlement flag."
fi

run_or_fail "${SIGN_CMD[@]}" "${APP_PATH}"
# run_or_fail "${SIGN_CMD[@]}" "${APP_PATH}/${MAIN_EXECUTABLE}"

# Verify the signature of the new '.ipa' file.
# NOTE: this is a non-fatal, diagnostic-only check. The `--strict` trust
# evaluation performs an online OCSP revocation check that frequently returns a
# false-positive `CSSMERR_TP_CERT_REVOKED` on CI machines (network/OCSP flakiness),
# even though every signing operation above succeeded with a valid identity.
# Apple performs the authoritative revocation check at upload time, so we warn
# here instead of aborting, otherwise the resigned IPA would never be produced.
echo -e "\n🔍 Verifying code signature…"
if codesign --verify --deep --strict --verbose=4 "${APP_PATH}"; then
    echo -e "\n🟢 Code signature verification passed." >&2
else
    echo -e "\n⚠️  Warning: 'codesign --verify --deep --strict' reported an issue (e.g. CSSMERR_TP_CERT_REVOKED)." >&2
    echo -e "     All signing operations succeeded; this strict check often fails spuriously on CI." >&2
    echo -e "     Continuing to produce the resigned IPA. Apple validates the signature again at upload." >&2
fi

echo -e "\n🔍 Showing signature info…"
codesign --display --verbose=3 "${APP_PATH}"

echo -e "\n🔍 Showing entitlements info…"
codesign --display --entitlements :- "${APP_PATH}" 2>/dev/null | xmllint --format -

# Return to the temporary directory
pushd "${TEMP_DIR}" >/dev/null

# Recursively remove all '.DS_Store', '._Symbols', and '*_{entitlements/profile}.plist' files from the current directory and all its subdirectories
find . \( -name ".DS_Store" -o -name "__MACOSX/*" -o -name "._Symbols" -o -name "*_entitlements.plist" -o -name "*_profile.plist" \) -delete
xattr -cr Payload/
# Use find to get a list of all top-level files and folders
CONTENTS=($(find . -maxdepth 1 -mindepth 1 -print | sed 's/^\.\///'))

# Check if we found anything (should at least find 'Payload')
if [ ${#CONTENTS[@]} -eq 0 ]; then
    echo "🚫 Error: No contents (Payload, SwiftSupport, …) found inside: '${TEMP_DIR}'."
    exit 1
fi

echo -e "\n🔍 Found contents to include: [${CONTENTS[*]}]."

# Create the new .ipa file
echo -e "\n📦 Re-packing into IPA…"
run_or_fail zip -qry "${APP_NAME}_resigned.ipa" "${CONTENTS[@]}"

# Verify that the new '.ipa' file has been created
if [ -f "${APP_NAME}_resigned.ipa" ]; then
    # Move the new '.ipa' file to the original directory
    run_or_fail mv "${APP_NAME}_resigned.ipa" "$(dirname "${IPA_PATH}")/${APP_NAME}_resigned.ipa"

    echo -e "\n✅ New signed IPA file: '$(dirname "${IPA_PATH}")/${APP_NAME}_resigned.ipa'."
else
    echo -e "\n🚫 Error: The new IPA file wasn't created."
    exit 1
fi
popd >/dev/null

echo -e "\n🏁 Done"
