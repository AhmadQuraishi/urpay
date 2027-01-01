#!/usr/bin/env python3

import os
import argparse
import sys

from enum import Enum


# noinspection PyPep8Naming
def ERROR(msg):
    print("\n[ERROR]: " + msg + "\n")
    sys.exit(-1)


class TargetType(Enum):
    REACT_NATIVE = 1,
    NATIVE_SCRIPT = 2,
    CORDOVA = 3,
    IONIC = 4


# # # Xcode integration functions # # #

def get_script_content(target_type, ph_path, b4h_path):
    if target_type == TargetType.CORDOVA:
        script_content = """
PH_DEST_DIR="$BUILT_PRODUCTS_DIR/$FULL_PRODUCT_NAME/www"
PH_TEMP_DIR=$(mktemp -d)
mv "$PH_DEST_DIR" "$PH_TEMP_DIR"
__PH_PATH__ __B4H_PATH__ -i "$PH_TEMP_DIR"/www -o "$PH_DEST_DIR" -t cordova-ios
if [[ $? != 0 ]]; then
    exit -1
fi
rm -rf "$PH_TEMP_DIR"/www
"""
    elif target_type == TargetType.NATIVE_SCRIPT:
        script_content = """
PH_DEST_DIR="$BUILT_PRODUCTS_DIR/$FULL_PRODUCT_NAME/app"
PH_TEMP_DIR=$(mktemp -d)
mv "$PH_DEST_DIR" "$PH_TEMP_DIR"
__PH_PATH__ __B4H_PATH__ -i "$PH_TEMP_DIR"/app -o "$PH_DEST_DIR" -t nativescript-ios
if [[ $? != 0 ]]; then
    exit -1
fi
pushd "$PH_TEMP_DIR/app"
du -a > $PROJECT_DIR/bundle_files.info
popd
rm -rf "$PH_TEMP_DIR"/app
"""
    elif target_type == TargetType.REACT_NATIVE:
        script_content = """
PH_DEST_DIR="$CONFIGURATION_BUILD_DIR/$UNLOCALIZED_RESOURCES_FOLDER_PATH"
BUNDLE_NAME="main.jsbundle"
PH_TEMP_DIR=$(mktemp -d)
mv "$PH_DEST_DIR/$BUNDLE_NAME" "$PH_TEMP_DIR/$BUNDLE_NAME"
__PH_PATH__ __B4H_PATH__ -i "$PH_TEMP_DIR/$BUNDLE_NAME" -o "$PH_DEST_DIR" -t reactnative-ios
if [[ $? != 0 ]]; then
    exit -1
fi
rm -f "$PH_TEMP_DIR/$BUNDLE_NAME"
"""
    elif target_type == TargetType.IONIC:
        script_content = """
PH_DEST_DIR="$BUILT_PRODUCTS_DIR/$FULL_PRODUCT_NAME/public"
PH_TEMP_DIR=$(mktemp -d)
mv "$PH_DEST_DIR" "$PH_TEMP_DIR"
__PH_PATH__ __B4H_PATH__ -i "$PH_TEMP_DIR"/public -o "$PH_DEST_DIR" -t ionic-ios
if [[ $? != 0 ]]; then
    exit -1
fi
rm -rf "$PH_TEMP_DIR"/public
"""

    script_content = script_content.replace("__PH_PATH__", ph_path)
    script_content = script_content.replace("__B4H_PATH__", b4h_path)
    return script_content


def get_config_by_framework(target_type, ph_path, b4h_path):
    if target_type == TargetType.CORDOVA:
        move_phases = {}
        bundling_phase = "Copy Staging Resources"

    elif target_type == TargetType.NATIVE_SCRIPT:
        move_phases = {"PBXResourcesBuildPhase": "NativeScript PreBuild"}
        bundling_phase = "PBXResourcesBuildPhase"

    elif target_type == TargetType.REACT_NATIVE:
        move_phases = {"Bundle React Native code and images": "[CP] Check Pods Manifest.lock"}
        bundling_phase = "Bundle React Native code and images"

    elif target_type == TargetType.IONIC:
        move_phases = {}
        bundling_phase = "PBXResourcesBuildPhase"

    return get_script_content(target_type, ph_path, b4h_path), move_phases, bundling_phase


def get_from_path(file_name):
    """Get `file_name` path searching by PATH environment variable."""
    from shutil import which
    return which(file_name)


# check that we are using the right version of pbxproj.
def check_pbxproj_version(pbxproj):
    oldest_version = "2.7.0"
    actual_version = pbxproj.__version__

    oldest_int = int(oldest_version.replace('.', ''))
    actual_int = int(actual_version.replace('.', ''))

    if actual_int < oldest_int:
        ERROR(u'Using pbxproj ' + actual_version + u'\nPlease install pbxproj ' + oldest_version + u', or newer')


def get_xcode_proj_dir(app_path):
    xc_prj_path = os.path.join(app_path, "ios", "App")
    if not os.path.isdir(xc_prj_path):
        xc_prj_path = os.path.join(app_path, "ios")
    if not os.path.isdir(xc_prj_path):
        xc_prj_path = os.path.join(app_path, "platforms", "ios")
    if not os.path.isdir(xc_prj_path):
        ERROR("Project " + app_path + " is not prepared for Xcode build.")

    projects = [e for e in os.listdir(xc_prj_path) if e.endswith('.xcodeproj')]
    if len(projects) != 1:
        ERROR("Project directory should only contain one Xcode project."
              " Please contact support@digital.ai for help resolving this error.")
    return os.path.join(xc_prj_path, projects[0])


def get_target_type(xc_prj, target):
    # Cordova has all the same phases as RN, so first check is for RN and NS only
    for phase in target.buildPhases:
        try:
            name = xc_prj.get_object(phase).name
            if name == "Bundle React Native code and images":
                return TargetType.REACT_NATIVE
            elif name == "NativeScript PreBuild":
                return TargetType.NATIVE_SCRIPT
        except:
            pass

    for phase in target.buildPhases:
        try:
            name = xc_prj.get_object(phase).name
            if name == "[CP] Check Pods Manifest.lock" or name == "[CP] Embed Pods Frameworks":
               return TargetType.IONIC
        except:
            pass
    return TargetType.CORDOVA


def get_phase_pos(xc_prj, target, phase_name):
    for i in range(0, len(target.buildPhases)):
        phase_key = target.buildPhases[i]
        name = None
        isa = None
        try:  # not all of them have names :(
            isa = xc_prj.get_object(phase_key).isa
            name = xc_prj.get_object(phase_key).name

        except:
            pass

        # React native could have different case even in same project
        if name is not None and name.lower() == phase_name.lower():
            return i
        if isa is not None and isa == phase_name:
            return i

    return None


# Move "phase_name" build phase execution right after "phase_after"
def move_phase(xc_prj, target, phase_name, phase_after):
    current_pos = get_phase_pos(xc_prj, target, phase_name)
    if current_pos is None:
        return False

    target_pos = get_phase_pos(xc_prj, target, phase_after)
    if target_pos is None:
        return False
    target_pos = target_pos if phase_after == "NativeScript PreBuild" else target_pos + 1

    if current_pos != target_pos:
        target.buildPhases.insert(target_pos, target.buildPhases[current_pos])
        if current_pos > target_pos:
            del target.buildPhases[current_pos + 1]
        else:
            del target.buildPhases[current_pos]

    return True


def delete_phase(xc_prj, target, phase_name):
    current_pos = get_phase_pos(xc_prj, target, phase_name)
    if current_pos is None:
        return False

    del target.buildPhases[current_pos]
    return True


def update_xcode(args):
    import pbxproj

    check_pbxproj_version(pbxproj)

    xc_prj_path = get_xcode_proj_dir(args.project)
    pbx_file = os.path.join(xc_prj_path, u'project.pbxproj')
    if not os.path.exists(pbx_file):
        ERROR("Could not locate project.pbxproj file. Make sure the iOS Xcode project is prepared.")

    print(" - Loading project:" + pbx_file)
    xc_prj = pbxproj.XcodeProject.load(pbx_file)

    xc_targets = []
    for t in xc_prj.get_object(xc_prj.rootObject).targets:
        target = xc_prj.get_object(t)

        # if targets provided, make changes only for those targets. 
        # all targets are affected otherwise
        if args.targets is not None and len(args.targets) > 0 and target.name not in args.targets:
            continue

        if args.remove:
            if delete_phase(xc_prj, target, "Run protect-hybrid-js"):
                print(f" - Deleting protect-hybrid-js execution from \"{target.name}\" target")
            xc_targets.append(target.name)
            continue

        if args.protect_hybrid_js is not None:
            ph_path = args.protect_hybrid_js
        else:
            ph_path = get_from_path("protect-hybrid-js")
        if ph_path is None:
            ERROR("Unable to locate protect-hybrid-js binary.")
        elif not os.path.isfile(ph_path):
            ERROR(f"Unable to locate protect-hybrid-js binary at {ph_path}."
                  " Make sure the path is correct and the file exists.")

        if args.blueprint is not None:
            blueprint_path = f"-b {args.blueprint}"
        else:
            blueprint_path = ""

        target_type = get_target_type(xc_prj, target)

        script_content, move_phases, bundling_phase = get_config_by_framework(target_type, ph_path, blueprint_path)

        script_name = "Run protect-hybrid-js"
        new_phase = pbxproj.pbxsections.PBXShellScriptBuildPhase.create(
            script_content,
            name=script_name)

        if get_phase_pos(xc_prj, target, script_name) is None:
            phase_moved = True
            for item in move_phases:
                if not move_phase(xc_prj, target, item, move_phases[item]):
                    phase_moved = False
            if not phase_moved:
                continue
            print(f" - Adding protect-hybrid-js execution to \"{target.name}\" target")
            target.add_build_phase(new_phase)
            target.get_parent()[new_phase.get_id()] = new_phase
            move_phase(xc_prj, target, script_name, bundling_phase)

        xc_targets.append(target.name)

    if len(xc_targets) == 0:
        ERROR(f"No valid targets among {str(target.buildPhases)} found."
              " Please contact support@digital.ai for help resolving this error.")

    xc_prj.save()


# # # ARGUMENTS # # #

def parse_cli_args():
    parser = argparse.ArgumentParser(
        description='Integrate Digital.ai Hybrid JavaScript Protection into an XCode project.')
    parser.add_argument("-p", "--project", metavar="<PATH>",
                        help="Path to the project directory (REQUIRED).",
                        required=True)
    parser.add_argument("-b", "--blueprint", metavar='<PATH>',
                        help="Path to the blueprint file.")
    parser.add_argument("-ph", "--protect-hybrid-js", metavar='<PATH>',
                        help="Path to the protect-hybrid-js binary.")
    parser.add_argument("-t", "--targets", nargs='*',
                        help="Xcode targets to be updated.")
    parser.add_argument("-r", "--remove",
                        help="Flag to remove protection from XCode project.",
                        action='store_true')

    args = parser.parse_args()
    args.project = os.path.abspath(args.project)
    if args.blueprint is not None:
        args.blueprint = os.path.abspath(args.blueprint)
    return args


def execute():
    print('Digital.ai Hybrid JavaScript Protection Integration - start')

    args = parse_cli_args()

    project_path = args.project
    if not os.path.exists(project_path):
        ERROR(f"Could not find the specified project directory: {project_path} .")

    update_xcode(args)

    print('Digital.ai Hybrid JavaScript Protection Integration - finish')


if __name__ == "__main__":
    execute()
    exit(0)
