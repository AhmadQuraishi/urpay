import * as React from 'react';
import View from 'src/v2/components/atoms/view';

import API from 'src/api';
import {ButtonAddToWallet} from './appleWalletButton';
import {useCardsContext} from '../../../../context';
import {CardUtils} from '../../../../util';
import {Util} from 'src/util';
import {CARD_CODE} from 'src/v2/features/cards/util/constants';

const buttonSize = Util.Functions.GetDeviceDimensions().width * 0.4;
CardUtils.initializeLang(); //<--check this

export const AppleWalletModule: React.FC = () => {
  const MyCardContext = useCardsContext();

  const isCardNormal =
    MyCardContext.cardsDetails?.cardStatus ===
    CardUtils.Constants?.CARD_STATUS.NORMAL;

  const addToWallet = (): any => {
    try {
      const cardSuffix = MyCardContext.cardsDetails?.maskedPan?.substring(
        (MyCardContext.cardsDetails?.maskedPan?.length || 0) - 4
      );
      const name = MyCardContext.cardsDetails?.embossingName;

      if (!cardSuffix || !name) {
        console.error('Missing required card data');
        return;
      }

      Util.Functions.AddToAppleWallet(
        name,
        cardSuffix,
        true,
        async (result: any) => {
          const response = await API.API_Calls.General.addToApplePay({
            nonce: result.nonce,
            nonceSignature: result.nonceSignature,
            apexCertificates: result.certificates,
            networkName:
              MyCardContext.cardsDetails?.productCode === CARD_CODE.MADA
                ? 'VisaMadaCo'
                : 'Visa',
            vpan: MyCardContext.cardsDetails?.vPan || '',
          });
          Util.Functions.ConfirmAddToAppleWallet(
            response.body.activationCode,
            response.body.encryptedPassData,
            response.body.wrappedKey || '',
            response.body.ephemeralPublicKey || ''
          );
        }
      );
    } catch (e) {
      console.error(e);
    }
  };

  if (!MyCardContext.cardsDetails?.cardStatus) {
    return null;
  }

  return (
    <View style={{opacity: isCardNormal ? 1 : 0.5}}>
      <ButtonAddToWallet
        vpan={MyCardContext.cardsDetails?.vPan || ''}
        embossingName={MyCardContext.cardsDetails?.embossingName || ''}
        cardSuffix={
          MyCardContext.cardsDetails?.maskedPan?.substring(
            (MyCardContext.cardsDetails?.maskedPan?.length || 0) - 4
          ) || ''
        }
        onPress={addToWallet}
        disabled={!isCardNormal}
        size={buttonSize}
        cardProduct={MyCardContext.cardsDetails?.productCode || ''}
      />
    </View>
  );
};
