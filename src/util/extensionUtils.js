import Keychain from 'react-native-keychain';
import {Platform} from 'react-native';
import {Util} from 'urpay/utils';
import API from 'urpay/api';
import {isSIT} from 'urpay/constants';

const SERVICES = {
  CARDS: 'WalletCards',
  USER: 'UserInfo',
};

class ExtensionUtils {
  AccessGroup = isSIT ? 'group.urpay.consumer.sit' : 'group.urpay.consumer';
  IsIOS = Platform.OS === 'ios';

  GetAPIHeaders = () => {
    const headers = API.generateAPIHeader({});
    delete headers['X-Client-Secret'];
    delete headers['X-Principle-Type'];
    delete headers['X-Security-Token'];
    delete headers['X-Session-Id'];
    return headers;
  };

  SetUserInfo = async ({consumerId, passcode}) => {
    if (this.IsIOS) {
      try {
        const encryptedPasscode = await Util.Functions.RSAEncryption(passcode);
        await Keychain.setGenericPassword(
          'userInfo',
          JSON.stringify({
            consumerId,
            passcode,
            encryptedPasscode,
            headers: this.GetAPIHeaders(),
          }),
          {
            service: SERVICES.USER,
            accessGroup: this.AccessGroup,
          },
        );
      } catch (e) {
        console.error({SetUserInfoError: e, message: e?.message});
      }
    }
  };

  IsCardDisabled = (status: string) => {
    return status !== '00';
  };

  SaveCards = async (list: Array<Object> = []): Promise<any> => {
    if (this.IsIOS) {
      try {
        const cards = list
          .filter((card) => !this.IsCardDisabled(card?.cardDetails?.cardStatus))
          .map((card) => {
            const {responseCardIdentifier, embossingName} =
            card.cardDetails || {};
            return {
              name: embossingName,
              productCode: card.cardProduct.productCode,
              vPan: responseCardIdentifier.vPan,
              suffix: responseCardIdentifier?.maskedPan?.slice?.(-4),
            };
          });
        await Keychain.setGenericPassword('cardsInfo', JSON.stringify(cards), {
          accessGroup: this.AccessGroup,
          service: SERVICES.CARDS,
        });
      } catch (err) {
        console.log({SaveCardsError: err, message: err.message});
      }
    }
  };

  ClearData = async () => {
    if (this.IsIOS) {
      await Keychain.resetGenericPassword({service: SERVICES.CARDS});
      await Keychain.resetGenericPassword({service: SERVICES.USER});
    }
  };
}

export default ExtensionUtils;
