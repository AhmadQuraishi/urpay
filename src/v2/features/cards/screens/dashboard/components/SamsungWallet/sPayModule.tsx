import * as React from 'react';
import { isEmpty } from 'lodash';

import { EntitlementWrapper } from 'src/components/entitlementWrapper';
import { CardUtils } from '../../../../util';
import { Util } from 'src/util';
import getTestId from 'src/util/getTestId';

import SPayButton from './sPayButton';
import { useCardsContext } from '../../../../context';

export const SPayModule: React.FC = () => {
    const { cardsDetails, vpan } = useCardsContext();

    const cardDetails = cardsDetails;

    // Check if we're on Android and Samsung Pay is supported
    const isAndroid = !Util.Functions.IsIOS();
    const isSamsungPayEnabled = Util.Functions.IsItemEntitled(
        Util.Constants.ITEM_ENTITLEMENTS.SPAY
    ).entitled;

    const sPayStatusCode = cardDetails?.statusCode;
    const isSPaySupported = sPayStatusCode !== undefined && [0, -4, -5].includes(sPayStatusCode);
    const showSPayButton = !isEmpty(cardDetails) && isSPaySupported && isAndroid && isSamsungPayEnabled;
    const isMadaCard =
        cardDetails?.productCode === CardUtils.Constants?.CARD_CODE.MADA;

    if (!showSPayButton || !vpan) {
        return null;
    }

    return (
        <EntitlementWrapper
            pageKey={
                isMadaCard
                    ? Util.Constants.ITEM_ENTITLEMENTS.SPAY_MADA
                    : Util.Constants.ITEM_ENTITLEMENTS.SPAY_VISA
            }>
            <SPayButton
                {...getTestId('SPayButton.v72eecb2-e296-45a0-bed1-ad55a2923ec2')}
            />
        </EntitlementWrapper>
    );
};

