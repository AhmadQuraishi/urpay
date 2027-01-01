// @flow
import {Constants} from './constants';
import {Functions} from './functions';
import SharedProcess from './sharedProcess';
import FormValidations from './formsValidations';
import {setDynamicVersion, getDynamicVersion} from './dynamicVersions';
import {calculateTheme} from './themes';
import RemoteConfig from './remoteConfig';
import ExtensionUtils from './extensionUtils';

const Func = new Functions();

class Ut {
  /**
   * This function will be called after language initialization
   */
  initializeLang(lang) {
    this.FormValidations = new FormValidations();
    this.Constants = new Constants();
  }

  Constants = new Constants();
  Functions = Func;
  SharedProcess = SharedProcess;
  FormValidations = new FormValidations();
  DynamicVersions = {setDynamicVersion, getDynamicVersion};
  Themes = {calculateTheme};
  RemoteConfig = RemoteConfig;
  Extension = new ExtensionUtils();
}

export const Util: Ut = new Ut();
export * from './crashlytics';
