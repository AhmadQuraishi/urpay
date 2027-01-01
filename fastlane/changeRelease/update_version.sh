# #!/bin/bash
# cd ../..
# # Check if the branch name is passed as an argument
# if [ -z "$1" ]; then
#     echo "Error: No branch name provided."
#     exit 1
# fi

# # Extract the version number from the branch name
# BRANCH_NAME="$1"
# NEW_VERSION="${BRANCH_NAME#release/}"

# # Output the extracted version
# echo "Extracted version: $NEW_VERSION"

# # Define the file paths
# CODEMAGIC_FILE="codemagic.yaml"        # Path to codemagic.yaml
# GRADLE_FILE="android/app/build.gradle" # Path to build.gradle
# PROJECT_PBXPROJ="ios/DWP.xcodeproj/project.pbxproj" # Path to project.pbxproj

# # Replace --pre-release-version in codemagic.yaml
# sed -i '' "s/--pre-release-version=\"[0-9.]*\"/--pre-release-version=\"$NEW_VERSION\"/" "$CODEMAGIC_FILE"

# # Replace versionName in build.gradle
# sed -i '' "s/versionName[[:space:]]*\"[0-9.]*\"/versionName \"$NEW_VERSION\"/" "$GRADLE_FILE"

# # Replace the first two occurrences of MARKETING_VERSION in project.pbxproj
# count=0
# while IFS= read -r line; do
#     if [[ $line =~ MARKETING_VERSION[[:space:]]*=[[:space:]]*([0-9.]+)\; ]]; then
#         ((count++))
#         if (( count <= 2 )); then
#             line="${line//MARKETING_VERSION = [0-9.]*/MARKETING_VERSION = $NEW_VERSION;}"
#         fi
#     fi
#     echo "$line" >> temp_file
# done < "$PROJECT_PBXPROJ"

# # Replace the original file with the modified temp file
# mv temp_file "$PROJECT_PBXPROJ"

# # Set Git user configuration for the runner
# git config --global user.name "maltamimi.c"
# git config --global user.email "maltamimi.c@neoleap.com.sa"

# # Add changes to git
# git add "$CODEMAGIC_FILE" "$GRADLE_FILE" "$PROJECT_PBXPROJ"

# # Commit the changes
# git commit -m "Update version to $NEW_VERSION"

# # Push the changes to the remote repository
# git push origin "$CI_COMMIT_REF_NAME"

#!/bin/bash

# Exit script on any error
cd ../..
set -e

# Check if branch name is passed as an argument
if [ -z "$1" ]; then
    echo "Error: No branch name provided"
    exit 1
fi

# Get the branch name from the first argument
BRANCH_NAME="$1"

# Extract the version from the branch name (after "release/")
NEW_VERSION="${BRANCH_NAME#release/}"

# Configure Git user details for the commit

git config --global user.name "maltamimi.c"
git config --global user.email "maltamimi.c@neoleap.com.sa"
# Checkout or create the branch locally
# git checkout -b "$BRANCH_NAME"

# Replace the version in the relevant files
sed -i '' "s/--pre-release-version=\"[0-9.]*\"/--pre-release-version=\"$NEW_VERSION\"/" codemagic.yaml
sed -i '' "s/versionName[[:space:]]*\"[0-9.]*\"/versionName \"$NEW_VERSION\"/" android/app/build.gradle

# Replace MARKETING_VERSION in the iOS project for the first two occurrences only
count=0
while IFS= read -r line; do
    if [[ $line =~ MARKETING_VERSION[[:space:]]*=[[:space:]]*([0-9.]+)\; ]]; then
        ((count++))
        if (( count <= 2 )); then
            line="${line//MARKETING_VERSION = [0-9.]*/MARKETING_VERSION = $NEW_VERSION;}"
        fi
    fi
    echo "$line" >> temp_file
done < ios/DWP.xcodeproj/project.pbxproj

mv temp_file ios/DWP.xcodeproj/project.pbxproj

# Check if there are any changes to commit
if [[ `git status --porcelain` ]]; then
    git add .
    git commit -m "Update version to $NEW_VERSION"
    # Push the changes back to the same branch in the remote repository
    git push https://gitlab.neoleap.com.sa/neoleap/wallet-core/urpay-consumer.git HEAD:$BRANCH_NAME --force
    echo "Changes pushed to branch $BRANCH_NAME"
else
    echo "No changes to commit"
fi
# 'https://gitlab.neoleap.com.sa/neoleap/wallet-core/urpay-consumer.git'