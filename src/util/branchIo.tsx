import AsyncStorage from '@react-native-async-storage/async-storage';
import branch from 'react-native-branch';
import {Util} from '.';
import AppContext from './AppContext';
import {Linking} from 'react-native';
class BranchIO {
  private unsubscribe: (() => void) | null = null;
  constructor() {
    this.unsubscribe = null; // Store the unsubscribe function
  }

  /**
   * Initialize Branch.io deep linking listener
   * Only initializes if Branch.io is enabled via remote config
   * This is a global SDK-level control
   */
  initializeBranchInviteID() {
    if (!Util.Functions.isBranchIOEntitled()) {
      return;
    }
    this.unsubscribeBranchInviteID();
    this.unsubscribe = branch.subscribe(({params}) => {
      this.getParametersFromDeepLink(params);
    });
  }

  async generateBranchLink({
    canonicalIdentifier,
    title,
    contentDescription,
    customMetadata,
    linkProperty,
  }) {
    if (!Util.Functions.isBranchIOEntitled()) {
      return null;
    }
    try {
      const branchUniversalObject = await branch.createBranchUniversalObject(
        canonicalIdentifier,
        {
          title,
          contentDescription,
          contentMetadata: {
            customMetadata: {
              ...customMetadata,
            },
          },
        }
      );

      const linkProperties = {
        feature: 'share',
        channel: 'app',
        ...linkProperty,
      };

      const controlParams = {
        $desktop_url: 'https://www.urpay.com.sa/download',
      };

      const {url} = await branchUniversalObject.generateShortUrl(
        linkProperties,
        controlParams
      );
      return url;
    } catch (error) {
      console.error('Error generating Branch link:', error);
      return null;
    }
  }

  getLatestReferringParamsBranchIo() {
    if (!Util.Functions.isBranchIOEntitled()) {
      return;
    }
    branch.getLatestReferringParams().then((params) => {
      this.getParametersFromDeepLink(params);
    });
  }

  getParametersFromDeepLink(params) {
    if (params?.deep_link_value) {
      if (params?.navigateToDeepLink) {
        Linking.canOpenURL(params?.deep_link_value).then((canNavigate) => {
          if (canNavigate) {
            Linking.openURL(params?.deep_link_value);
          }
        });
      } else {
        let Decrypt = Util.Functions.DecryptCardInformation(
          params?.deep_link_value,
          Util.Constants.REFERRAL_KEY.base64Key,
          true
        );
        AsyncStorage.setItem(
          Util.Constants.ASYNC_STORAGE_KEYS.REFER_ID,
          Decrypt
        );
      }
    }
  }

  unsubscribeBranchInviteID() {
    // Unsubscribe from Branch events if the function is defined
    if (this.unsubscribe) {
      this.unsubscribe();
      this.unsubscribe = null; // Clear the unsubscribe reference
    }
  }
}

export default new BranchIO();
