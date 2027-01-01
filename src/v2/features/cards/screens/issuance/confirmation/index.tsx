import React from 'react';
import { useStyle } from 'src/Theme/useStyle';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import styles from './styles';

import useCardIssuanceConfirmationController from './controller';
import CardWithDetails from 'src/v2/components/organisms/cardDetails';
import View from 'src/v2/components/atoms/view';
import Disclaimer from 'src/v2/components/molecules/disclaimer';
import { TermsAndConditions } from 'src/v2/constants/termsAndConditions';
import { useCardsContent } from 'src/v2/features/cards/hooks/useCardsContent';
import { CARD_TYPE } from 'src/v2/features/helpCenter/util/constants.ts';

interface ICardIssuanceConfirmationProps {}

export const CardIssuanceConfirmation: React.FC<
  ICardIssuanceConfirmationProps
> = () => {
  const {
    loading,
    onSubmit,
    cardDetails,
    amountDetails,
    addressLine,
    deliveryDetails,
    selectedCardType,
    totalAmount,
    currency,
  } = useCardIssuanceConfirmationController();

  const viewStyle = useStyle(styles);

  const content = useCardsContent('CONFIRMATION');

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: { key: 'neopCards.MadaConf.Title1' },
        closeIndicator: 'POP',
      }}
      footerProps={{
        primaryButton: {
          label: { key: 'Confirm.Button' },
          onPress: onSubmit,
          loading: loading,
          amount: {
            value: totalAmount,
            currency: currency,
            textColor: viewStyle.amount,
          },
        },
        acceptancelinks: [
          {
            label: { key: 'Accept.TNC' },
            buttonLabel: { key: 'TNC.Button2' },
            link: TermsAndConditions.CardsTermsUrl,
            // onPress: () => setIsAccepted(!isAccepted),
          },
        ],
      }}
    >
      <View style={viewStyle.container}>
        <CardWithDetails
          header={{ label: content.section1 }}
          data={cardDetails}
          style={viewStyle.card}
          skeleton={loading}
          cellType="keyValCellView"
        />
        {selectedCardType === CARD_TYPE.PHYSICAL && addressLine?.city && (
          <CardWithDetails
            header={{
              label: { key: 'neopCards.MadaDelivery.Section1' },
              // onPress: pop,
            }}
            cellType="keyValCellView"
            data={deliveryDetails}
            style={viewStyle.card}
            skeleton={loading}
          />
        )}
        <CardWithDetails
          header={{ label: { key: 'neopCards.MadaConf.Title2' } }}
          data={amountDetails}
          style={viewStyle.card}
          skeleton={loading}
          cellType="keyValCellView"
        />
        {selectedCardType === CARD_TYPE.PHYSICAL && (
          <Disclaimer
            message="Cards.PhysicalDelive.Hint"
            showCloseButton={false}
          />
        )}
      </View>
    </ScreenWithScroll>
  );
};
