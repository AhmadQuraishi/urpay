#!/usr/bin/env python3

import os
import argparse
import subprocess
import shutil
import tempfile
import fnmatch
import json
import tokenize

from enum import Enum
from zipfile import ZipFile, ZipInfo


class TargetType(Enum):
    REACT_NATIVE = 1,
    NATIVESCRIPT = 2,
    CORDOVA = 3,
    IONIC = 4,
    DEFAULT = 5


# # # ARGUMENTS # # #


def parse_cli_args():
    parser = argparse.ArgumentParser(
        description='Apply default protection to React Native, NativeScript, Cordova or Ionic iOS apps.')
    parser.add_argument("-i", "--input", metavar='<PATH>',
                        help="Path to input IPA or XCARCHIVE file.", required=True)
    parser.add_argument("-b4h", "--blueprint-for-hybrid", metavar='<PATH>',
                        help="Path to the blueprint file for protect-hybrid-js.")
    parser.add_argument("-b4a", "--blueprint-for-arm", metavar='<PATH>',
                        help="Path to the blueprint file for protect-arm.")
    target_type_group = parser.add_mutually_exclusive_group(required=False)
    target_type_group.add_argument("-rn", "--reactnative",
                                   help="Indicate that the supplied iOS file is a React Native app.",
                                   action='store_true')
    target_type_group.add_argument("-ns", "--nativescript",
                                   help="Indicate that the supplied iOS file is a NativeScript app.",
                                   action='store_true')
    target_type_group.add_argument("-co", "--cordova",
                                   help="Indicate that the supplied iOS file is a Cordova app.",
                                   action='store_true')
    target_type_group.add_argument("-io", "--ionic",
                                   help="Indicate that the supplied iOS file is an Ionic (Capacitor) app.",
                                   action='store_true')

    parser.add_argument("-ph", "--protect-hybrid-js", metavar='<PATH>',
                        help="Path to the protect-hybrid-js.")
    parser.add_argument("-pa", "--protect-arm", metavar='<PATH>',
                        help="Path to the protect-arm.")
    parser.add_argument("-dnp", "--disable-native-protection",
                        help="Flag to disable protection using Digital.ai App Security for Mobile: ARM",
                        action='store_true')
    parser.add_argument("--license-ephemeral-token", metavar='<TOKEN>',
                        help="Operate in ephemeral mode with the provided token.")
    parser.add_argument("--license-region", metavar='<REGION>',
                        help="Select region for licensing and AppAware instances.")

    return parser.parse_args()


# # # HybridJavaScriptProtection # # #

class HybridJavaScriptProtection:
    def __init__(self, protect_hybrid_path):
        assert protect_hybrid_path
        self._protect_hybrid_exe = protect_hybrid_path
        self.config_file_path = None
        self.updated_config_file_path = None
        self.input_folder = None
        self.output_folder = None
        self.target_type = TargetType.DEFAULT
        self.license_ephemeral_token = None
        self.license_region = None

    def protect(self):
        self.update_relative_ignorepaths()
        exe_args = [self._protect_hybrid_exe]
        exe_args.extend(self.create_protect_hybrid_arguments())

        return subprocess.call(exe_args)

    def update_relative_ignorepaths(self):
        if self.input_folder and self.config_file_path:
            protect_hybrid_json = load_json_from_file(self.config_file_path)

            targets = get_insensitive(protect_hybrid_json, "targets")
            paths_updated = False

            if targets:
                for target in targets:
                    old_paths = get_insensitive(targets[target], 'ignorePaths')
                    if old_paths:
                        updated_paths = []
                        for path in old_paths:
                            if os.path.exists(path):
                                updated_path = path
                            else:
                                realpath = os.path.realpath(self.input_folder)
                                updated_path = os.path.join(realpath, path.strip("/"))
                            updated_paths.append(updated_path)
                        set_insensitive(targets[target], 'ignorePaths', updated_paths)

                        paths_updated = True

                if paths_updated:
                    self.updated_config_file_path = self.config_file_path + "_updated.json"
                    with open(self.updated_config_file_path, 'w') as output_json_file:
                        json.dump(protect_hybrid_json, output_json_file, indent=2)

    def create_protect_hybrid_arguments(self):
        protect_hybrid_args = []

        if self.updated_config_file_path:
            protect_hybrid_args.extend(["-b", self.updated_config_file_path])
        elif self.config_file_path:
            protect_hybrid_args.extend(["-b", self.config_file_path])

        if self.input_folder:
            protect_hybrid_args.extend(["-i", self.input_folder])

        if self.output_folder:
            protect_hybrid_args.extend(["-o", self.output_folder])

        if self.target_type == TargetType.REACT_NATIVE:
            protect_hybrid_args.extend(["-t", "reactnative-ios"])
        elif self.target_type == TargetType.NATIVESCRIPT:
            protect_hybrid_args.extend(["-t", "nativescript-ios"])
        elif self.target_type == TargetType.CORDOVA:
            protect_hybrid_args.extend(["-t", "cordova-ios"])
        elif self.target_type == TargetType.IONIC:
            protect_hybrid_args.extend(["-t", "ionic-ios"])

        if self.license_ephemeral_token:
            protect_hybrid_args.extend(["--license-ephemeral-token", self.license_ephemeral_token])
        if self.license_region:
            protect_hybrid_args.extend(["--license-region", self.license_region])

        return protect_hybrid_args


# # # Json load with comments removal # # #
SKIP_TOKEN_TYPES = [tokenize.ENCODING, tokenize.NL, tokenize.NEWLINE, tokenize.ENDMARKER]


def get_ignored_tokens_count(tokens, current_idx):
    max_idx = len(tokens)
    if current_idx >= max_idx:
        return 0
    token = tokens[current_idx]

    if token.type == tokenize.OP:
        # single line comment skip
        if token.string == '//':
            for idx in range(current_idx + 1, max_idx):
                token = tokens[idx]
                if token.type == tokenize.NL or token.type == tokenize.NEWLINE:
                    return idx - current_idx
            return 0

        # multiline comment skip
        if token.string == '/' and (current_idx < max_idx - 1) and tokens[current_idx + 1].string == '*':
            for idx in range(current_idx + 1, max_idx - 1):
                token = tokens[idx]
                if token.string == '*' and tokens[idx + 1].string == '/':
                    return 2 + idx - current_idx
            return 0
    elif token.type in SKIP_TOKEN_TYPES:
        return 1
    return 0


def is_trailing_comma(tokens, current_idx):
    token = tokens[current_idx]
    max_idx = len(tokens)
    return (token.type == tokenize.OP and
            token.string == ',' and
            (current_idx + 1 == max_idx or tokens[current_idx + 1].string == "}" or tokens[
                current_idx + 1].string == "]"))


def remove_comments_and_newlines(tokens):
    output = []
    max_idx = len(tokens)
    idx = 0
    while idx < max_idx:
        count = get_ignored_tokens_count(tokens, idx)
        if count:
            idx += count
        else:
            output.append(tokens[idx])
            idx += 1
    return output


def remove_trailing_commas(tokens):
    output = []
    for i in range(0, len(tokens)):
        if not is_trailing_comma(tokens, i):
            output.append(tokens[i])
    return output


def get_json_as_string(file_name):
    output_string = ""
    with open(file_name, 'rb') as json_file:
        try:
            tokens = list(tokenize.tokenize(json_file.read))
        except Exception as e:
            raise ValueError("Provided blueprint file '" + file_name + "' contains invalid JSON. " + str(e))
        tokens = remove_comments_and_newlines(tokens)
        tokens = remove_trailing_commas(tokens)
        for i in range(0, len(tokens)):
            output_string += tokens[i].string
    return output_string.strip()


def get_insensitive(json_struct, key):
    if json_struct is None:
        return None
    keys = list(json_struct.keys())
    for i in range(0, len(keys)):
        if keys[i].lower() == key.lower():
            return json_struct[keys[i]]
    return None


def set_insensitive(json_struct, key, value):
    if json_struct is None:
        return None
    keys = list(json_struct.keys())
    for i in range(0, len(keys)):
        if keys[i].lower() == key.lower():
            json_struct[keys[i]] = value
            return


def load_json_from_file(file_name):
    json_str = get_json_as_string(file_name)
    if len(json_str) == 0:
        raise ValueError("Provided blueprint file '" + file_name +
                         "' is empty. Make sure the file is a non-empty JSON.")
    try:
        return json.loads(json_str)
    except Exception as e:
        raise ValueError("Provided blueprint file '" + file_name + "' contains invalid JSON. " + str(e))


# # # Utils # # #

def remove_dir(dir_name):
    if os.path.isdir(dir_name):
        shutil.rmtree(dir_name)


def get_from_path(file_name):
    """Get `file_name` path searching by PATH environment variable."""
    from shutil import which
    return which(file_name)


def is_on_path(name):
    """Check whether `name` is on PATH."""
    return get_from_path(name) is not None


def validate_executable_path(pathname, executable, executable_description):
    if pathname is not None:
        if not os.path.isfile(pathname):
            raise ValueError(
                'Invalid pathname: ' + pathname + '. Unable to use this as the ' + executable_description +
                ' executable.')
        return pathname

    if not is_on_path(executable):
        raise ValueError('No argument for ' + executable_description + ' provided. Unable to locate the ' +
                         executable_description + ' executable on PATH.')
    return executable


def file_without_extension(file_name):
    return os.path.splitext(file_name)[0]


def get_files_in_folder(folder, file_patterns, skip_patterns, relative_to=None, recursive=True):
    search_folder = "".join([folder.strip().rstrip("/"), "/"])
    files = []
    if not os.path.isdir(search_folder):
        print("[X] Search dir (" + search_folder + ") does not exist in current path:" + os.getcwd())
    else:
        all_entries = os.listdir(search_folder)
        for item in all_entries:
            path_name = os.path.join(search_folder, item)
            if not os.path.islink(path_name):
                if os.path.isdir(path_name) and recursive:
                    process = True
                    for pattern in skip_patterns:
                        if fnmatch.fnmatch(path_name, pattern.rstrip("*")):
                            process = False
                            break
                    if process:
                        files.extend(get_files_in_folder(path_name, file_patterns, skip_patterns,
                                                         relative_to, recursive))
                else:
                    include = True
                    for pattern in skip_patterns:
                        if fnmatch.fnmatch(path_name, pattern):
                            include = False
                            break
                    if include:
                        include = False
                        for pattern in file_patterns:
                            if fnmatch.fnmatch(path_name, pattern):
                                include = True
                                break
                    if include:
                        if relative_to is not None:
                            files.extend([path_name.replace(relative_to, '').lstrip("/")])
                        else:
                            files.extend([path_name])

    return files


def create_folders(to_folder, relative_pathname):
    folders = relative_pathname.replace(os.path.basename(relative_pathname), "").rstrip("/").split("/")
    for folder in folders:
        if len(folder.strip()) > 0:
            to_folder = os.path.join(to_folder, folder.strip())
            if not os.path.isdir(to_folder):
                os.mkdir(to_folder)


def copy_with_path(from_folder, to_folder, relative_pathname):
    create_folders(to_folder, relative_pathname)
    print("Copying file: " + relative_pathname)
    shutil.copyfile(os.path.join(from_folder, relative_pathname), os.path.join(to_folder, relative_pathname))


# retrieve folders which appear prior to "app" or "*.app" (including):
#  get_path_to_folder("a/b.app/app/d/") should return "a/b.app/app"
#  get_path_to_folder("a/b/c.app/d/") should return "a/b/c.app"
def get_path_to_app_folder(full_path):
    folders = full_path.split("/")
    idx = -1
    for i in range(len(folders) - 1, 0, -1):
        if "www" == folders[i] or "app" == folders[i] or folders[i].endswith(".app"):
            idx = i
            break
    result = None
    if idx >= 0:
        result = ""
        for i in range(0, idx + 1):
            result = os.path.join(result, folders[i])
    return result


class ZipFileWithPermissions(ZipFile):
    """ Custom ZipFile class handling file permissions. """

    def _extract_member(self, member, target_path, pwd):
        if not isinstance(member, ZipInfo):
            member = self.getinfo(member)

        # noinspection PyUnresolvedReferences,PyProtectedMember
        target_path = super()._extract_member(member, target_path, pwd)

        attr = member.external_attr >> 16
        if attr != 0:
            os.chmod(target_path, attr)
        return target_path


def extract_zip_file(source_file_name, target_file_name):
    zip_ref = ZipFileWithPermissions(source_file_name, 'r')
    zip_ref.extractall(target_file_name)
    zip_ref.close()


def compress_zip_file(source_file_name, target_file_name):
    target_file_name_without_ext = file_without_extension(target_file_name)
    shutil.make_archive(target_file_name_without_ext, 'zip', source_file_name)
    os.rename(target_file_name_without_ext + ".zip", target_file_name)


def convert_plist(folder, conversion_format):
    plist_file = os.path.join(folder, "Info.plist")
    if os.path.exists(plist_file):
        args = ["plutil", "-convert", conversion_format, plist_file]
        if subprocess.call(args) != 0:
            print("Failed to convert plist file")


def get_target_type_from_blueprint(blueprint_path):
    """Extract target type from blueprint file's globalConfiguration section."""
    if blueprint_path is None:
        return None
    
    try:
        blueprint_json = load_json_from_file(blueprint_path)
        global_config = get_insensitive(blueprint_json, "globalConfiguration")
        if global_config is not None:
            target_type_str = get_insensitive(global_config, "targetType")
            if target_type_str:
                target_type_lower = target_type_str.lower()
                if target_type_lower == "reactnative-ios":
                    return TargetType.REACT_NATIVE
                elif target_type_lower == "nativescript-ios":
                    return TargetType.NATIVESCRIPT
                elif target_type_lower == "cordova-ios":
                    return TargetType.CORDOVA
                elif target_type_lower == "ionic-ios":
                    return TargetType.IONIC
    except Exception:
        # If blueprint parsing fails, return None to fall back to command line args or default
        pass
    
    return None


def update_arm_blueprint(blueprint, updated_blueprint, input_path, output_path):
    if 'globalConfiguration' not in blueprint:
        blueprint['globalConfiguration'] = {}
    global_dict = blueprint["globalConfiguration"]
    if 'input' not in global_dict:
        global_dict['input'] = ''
    global_dict["input"] = input_path
    if 'output' not in global_dict:
        global_dict['output'] = ''
    global_dict["output"] = output_path
    with open(updated_blueprint, 'w') as output_json_file:
        json.dump(blueprint, output_json_file, indent=2)


# # # VALIDATION # # #


def validate_file_exists(path):
    if not os.path.exists(path):
        raise ValueError('Unable to locate file: "{}".'.format(path))


def get_input(input_string):
    if input_string is not None:
        validated_string = input_string.strip()
        if len(validated_string) > 0:
            return validated_string
    return None


# # # Stdout # # #

def print_section_start(message):
    print('---- ' + message + ' ----\n')


def print_section_end():
    print('')


def protect_archive(args, protect_hybrid_path, protect_hybrid_blueprint, protect_arm_path, protect_arm_blueprint,
                    input_archive, native_protection, is_ipa):
    temporary_folder = tempfile.mkdtemp()

    try:
        input_folder = os.path.join(temporary_folder, "input")
        output_folder = os.path.join(temporary_folder, "output")
        updated_protect_arm_blueprint = None

        if is_ipa:
            print_section_start('Extracting files')
            extracted_folder = os.path.join(temporary_folder, "extracted")
            os.mkdir(extracted_folder)
            ipa_fullpath = os.path.realpath(input_archive)
            ipa_filename_no_extension = file_without_extension(ipa_fullpath)
            extract_zip_file(source_file_name=ipa_fullpath, target_file_name=extracted_folder)
            print('Extracted "{}" to the temporary directory "{}".'.format(ipa_fullpath, extracted_folder))
            print_section_end()
            copyable_folder = extracted_folder
        else:
            copyable_folder = input_archive

        print_section_start('Copying protectable files')
        os.mkdir(input_folder)
        os.mkdir(output_folder)
        
        target_type = TargetType.DEFAULT
        if args.reactnative:
            target_type = TargetType.REACT_NATIVE
        elif args.nativescript:
            target_type = TargetType.NATIVESCRIPT
        elif args.cordova:
            target_type = TargetType.CORDOVA
        elif args.ionic:
            target_type = TargetType.IONIC
        else:
            # If no command line target type specified, try to get it from blueprint
            blueprint_target_type = get_target_type_from_blueprint(protect_hybrid_blueprint)
            if blueprint_target_type is not None:
                target_type = blueprint_target_type
        
        include_patterns = ["*.jsbundle", "*.js", "*.html"]
        if target_type == TargetType.NATIVESCRIPT:
            include_patterns.append("*.mjs")
            
        files = get_files_in_folder(copyable_folder, include_patterns, [], copyable_folder, True)
        path_to_app = None
        for file in files:
            if path_to_app is None:  # Get path to "app", "www" or "*.app" folder (NativeScript/Cordova/ReactNative)
                path_to_app = get_path_to_app_folder(file.replace(os.path.basename(file), ""))  # supply only folders
            copy_with_path(copyable_folder, input_folder, file)
            create_folders(output_folder, file)  # create relative path to app
        if path_to_app is not None:
            convert_plist(os.path.join(input_folder, path_to_app), "xml1")
            print("Offset path to detected app folder: " + path_to_app)
        print_section_end()

        print_section_start('Protecting with protect-hybrid-js')
        sjs = HybridJavaScriptProtection(protect_hybrid_path=protect_hybrid_path)
        if path_to_app is not None:
            sjs.input_folder = os.path.join(input_folder, path_to_app)
            sjs.output_folder = os.path.join(output_folder, path_to_app)
        else:
            sjs.input_folder = input_folder
            sjs.output_folder = output_folder
        sjs.config_file_path = protect_hybrid_blueprint
        sjs.target_type = target_type
        sjs.license_ephemeral_token = args.license_ephemeral_token
        sjs.license_region = args.license_region
        if sjs.protect() != 0:
            raise ValueError("Failed to apply protect-hybrid-js.")
        print_section_end()

        print_section_start('Creating protected archive')
        base_name = os.path.basename(input_archive)
        if is_ipa:
            protected_folder = os.path.join(temporary_folder, "protected")
        else:
            protected_folder = os.path.join(temporary_folder, "Protected_" + base_name)
            remove_dir(protected_folder)  # remove output from previous run
        shutil.copytree(copyable_folder, protected_folder)
        if path_to_app is not None:
            convert_plist(sjs.output_folder, "binary1")
        files = get_files_in_folder(output_folder, ["*"], [], output_folder, True)
        for file in files:
            shutil.copyfile(os.path.join(output_folder, file),
                            os.path.join(protected_folder, file))
        print_section_end()

        if is_ipa:
            print_section_start('Compressing')
            arm_input = ipa_filename_no_extension + '-protected.ipa'
            compress_zip_file(source_file_name=protected_folder, target_file_name=arm_input)
            print('Compressed the temporary directory "{}" as "{}".'.format(protected_folder, arm_input))
            print_section_end()
        else:
            arm_input = protected_folder

        if native_protection:
            print_section_start('Protecting with protect-arm')
            protected_protect_arm_xcarchive_path = os.path.realpath(
                input_archive.replace(base_name, "Protected " + base_name))
            try:
                protect_arm_args = [protect_arm_path]
                if protect_arm_blueprint is not None:
                    updated_protect_arm_blueprint = protect_arm_blueprint + "_updated.json"
                    protect_arm_json = load_json_from_file(protect_arm_blueprint)
                    update_arm_blueprint(
                        protect_arm_json, updated_protect_arm_blueprint,
                        arm_input, protected_protect_arm_xcarchive_path)
                    protect_arm_args.extend(["--input", updated_protect_arm_blueprint])
                else:
                    protect_arm_args.extend(["--input", arm_input])
                    protect_arm_args.extend(["--output", protected_protect_arm_xcarchive_path])
                if args.license_ephemeral_token:
                    protect_arm_args.extend(["--license-ephemeral-token", args.license_ephemeral_token])
                if args.license_region:
                    protect_arm_args.extend(["--license-region", args.license_region])
                result = subprocess.call(protect_arm_args)
                if result != 0:
                    raise ValueError(
                        "Please check output for error description (Digital.ai App Security for Mobile: ARM execution"
                        " code= " + str(result) + ")")
            except Exception as exc:
                raise ValueError("Exception during Digital.ai Apple Native Protection execution: " + str(exc))
            print_section_end()

    except ValueError as inst:
        print_section_end()
        print_section_start('Exception')
        print(inst)
        print_section_end()
    finally:
        print_section_start('Cleaning')
        if sjs.updated_config_file_path is not None and os.path.exists(sjs.updated_config_file_path):
            os.remove(sjs.updated_config_file_path)
        if updated_protect_arm_blueprint is not None and os.path.exists(updated_protect_arm_blueprint):
            os.remove(updated_protect_arm_blueprint)
        print('Removed the temporary directory "{}".'.format(temporary_folder))
        remove_dir(temporary_folder)
        print_section_end()


# # # MAIN # # #


def execute():
    print('Digital.ai Hybrid JavaScript Protection (iOS) - start')

    args = parse_cli_args()

    protect_hybrid_path = get_input(args.protect_hybrid_js)
    protect_arm_path = get_input(args.protect_arm)
    protect_hybrid_config = get_input(args.blueprint_for_hybrid)
    protect_arm_config = get_input(args.blueprint_for_arm)

    native_protection = not args.disable_native_protection

    # initial validation

    try:
        if native_protection:
            protect_arm_path = validate_executable_path(protect_arm_path, "protect-arm",
                                                        "Digital.ai App Security for Mobile: ARM")

        validate_file_exists(args.input)
        if protect_arm_config is not None:
            validate_file_exists(protect_arm_config)
        if protect_hybrid_config is not None:
            validate_file_exists(protect_hybrid_config)
        protect_hybrid_path = validate_executable_path(protect_hybrid_path, "protect-hybrid-js",
                                                       "Digital.ai Hybrid JavaScript Protection")

    except Exception as e:
        raise SystemExit(e)

    _, file_extension = os.path.splitext(args.input)
    protect_archive(args, protect_hybrid_path, protect_hybrid_config, protect_arm_path, protect_arm_config,
                    args.input, native_protection, file_extension.lower() == ".ipa")

    print('Digital.ai Hybrid JavaScript Protection (iOS) - finish')


if __name__ == "__main__":
    execute()
