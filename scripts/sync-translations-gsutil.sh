#!/bin/bash

# Script to sync translation files using gsutil
# Downloads from gs://urpay-np101.appspot.com/languages/translations to src/i18next/

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
STORAGE_BASE="gs://urpay-np101.appspot.com/languages/translations"
TARGET_DIR="src/i18next"

# Get script and project paths
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"

# Add Google Cloud SDK to PATH (common locations)
if [ -d "/Users/$USER/google-cloud-sdk/bin" ]; then
    export PATH="/Users/$USER/google-cloud-sdk/bin:$PATH"
elif [ -d "$HOME/google-cloud-sdk/bin" ]; then
    export PATH="$HOME/google-cloud-sdk/bin:$PATH"
elif [ -d "/opt/google-cloud-sdk/bin" ]; then
    export PATH="/opt/google-cloud-sdk/bin:$PATH"
fi

cd "$PROJECT_DIR"

# Create target directory if missing
mkdir -p "$TARGET_DIR"

# Temporary file for capturing failed downloads
FAILED_FILE_LIST=$(mktemp)

echo -e "${BLUE}🚀 Syncing translation files...${NC}"
echo -e "${BLUE}📁 Source: $STORAGE_BASE${NC}"
echo -e "${BLUE}📁 Target: $TARGET_DIR${NC}"
echo ""

# Check gsutil
if ! command -v gsutil >/dev/null ; then
    echo -e "${RED}❌ gsutil is not installed${NC}"
    exit 1
fi

# Check auth
echo -e "${YELLOW}🔐 Checking authentication...${NC}"
if ! gsutil ls gs://urpay-np101.appspot.com/ >/dev/null ; then
    echo -e "${RED}❌ Not authenticated with Google Cloud${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Authenticated${NC}"
echo ""

# List files
echo -e "${BLUE}📋 Listing available files...${NC}"
AVAILABLE_FILES=$(gsutil ls "$STORAGE_BASE/*.json" | sed 's|.*/||' || echo "")

if [ -z "$AVAILABLE_FILES" ]; then
    echo -e "${RED}❌ No JSON files found${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Found: $(echo "$AVAILABLE_FILES" | tr '\n' ' ')${NC}"
echo ""

# Function used by xargs
download_file() {
    local filename=$1
    local source="$STORAGE_BASE/$filename"
    local target="$TARGET_DIR/$filename"

    echo -e "${YELLOW}📥 Syncing $filename...${NC}"

    if gsutil cp "$source" "$target" >/dev/null 2>&1 ; then
        if [ -f "$target" ]; then
            size=$(du -h "$target" | cut -f1)
            echo -e "${GREEN}✅ $filename synced ($size)${NC}"
        else
            echo -e "${RED}❌ $filename sync failed (file missing)${NC}"
            echo "$filename" >> "$FAILED_FILE_LIST"
        fi
    else
        echo -e "${RED}❌ $filename sync failed${NC}"
        echo "$filename" >> "$FAILED_FILE_LIST"
    fi
}

export -f download_file
export STORAGE_BASE TARGET_DIR FAILED_FILE_LIST RED GREEN YELLOW NC

# Download concurrently
echo -e "${BLUE}⚙️  Downloading files concurrently (4 at a time)...${NC}"
echo "$AVAILABLE_FILES" | xargs -n1 -P4 -I{} bash -c 'download_file "$@"' _ {}

echo ""
echo -e "${YELLOW}🧮 Counting successfully synced files...${NC}"
SUCCESS_COUNT=$(find "$TARGET_DIR" -type f -name '*.json' | wc -l | tr -d ' ')
TOTAL_COUNT=$(echo "$AVAILABLE_FILES" | wc -l | tr -d ' ')

# Clean old files
echo -e "${YELLOW}🧹 Cleaning up old files...${NC}"
CLEANED=0
REMOVED_FILES=()
EXPECTED=$(echo "$AVAILABLE_FILES" | tr '\n' ' ')

for file in "$TARGET_DIR"/*.json; do
    [ -f "$file" ] || continue
    name=$(basename "$file")
    if ! echo "$EXPECTED" | grep -q "$name"; then
        echo -e "${YELLOW}⚠️  Removing old file: $name${NC}"
        rm "$file"
        REMOVED_FILES+=("$name")
        ((CLEANED++))
    fi
done

if [ $CLEANED -gt 0 ]; then
    echo -e "${GREEN}✅ Removed $CLEANED old files:${NC}"
    for f in "${REMOVED_FILES[@]}"; do
        echo -e "   - $f"
    done
else
    echo -e "${GREEN}✅ No old files to remove${NC}"
fi


echo ""
echo -e "${BLUE}📊 Sync Results:${NC}"
echo -e "${GREEN}✔ Synced: $SUCCESS_COUNT/$TOTAL_COUNT files${NC}"

# Print failed files (if any)
if [ -s "$FAILED_FILE_LIST" ]; then
    echo -e "${RED}❌ Failed files:${NC}"
    cat "$FAILED_FILE_LIST"
    rm "$FAILED_FILE_LIST"
    exit 1
fi

rm "$FAILED_FILE_LIST"
echo -e "${GREEN}🎉 All translations synced successfully!${NC}"
exit 0
