import React, {useMemo} from 'react';
import {View} from 'react-native';
import {useRoute, RouteProp} from '@react-navigation/native';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import CardWithDetails from 'src/v2/components/organisms/cardDetails';
import {TermsAndConditions} from 'src/v2/constants/termsAndConditions';
import CheckBox from 'src/v2/components/atoms/checkBox';
import {CHECKBOX_SIZE} from 'src/v2/components/atoms/checkView/constants';
import i18n from 'src/i18next/i18n';
import {useStyle} from 'src/Theme/useStyle';
import Loader from 'src/v2/components/atoms/loader';
import ReplacementConfirmationController from './controller';
import styles from './styles';

interface RouteParams {
  selectedReason?: string;
  reasonLabel?: string;
}

const CardsSettingsReplacementCardConfirmation: React.FC = () => {
  const route = useRoute<RouteProp<{params: RouteParams}, 'params'>>();
  const style = useStyle(styles);

  const {
    isAccepted,
    setIsAccepted,
    loading,
    isError,
    submitting,
    onSubmit,
    reasonDetails,
    amountDetails,
    deliveryLocationDetails,
    totalAmount,
    currency,
  } = ReplacementConfirmationController();

  const footerChildren = useMemo(() => {
    return (
      <CheckBox
        label={{key: 'Accept.TNC'}}
        checked={isAccepted}
        size={CHECKBOX_SIZE.LARGE}
        onChange={setIsAccepted}
        style={style.checkBox}
        textSize="S"
        link={{key: 'Terms&Conditions.Button'}}
        url={TermsAndConditions.CardsTermsUrl}
      />
    );
  }, [isAccepted, style.checkBox]);

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {key: 'Confirmation.Header'},
        closeIndicator: 'POP',
        type: 'default',
      }}
      footerProps={{
        horizontal: true,
        primaryButton: {
          label: {key: 'Confirm.Button'},
          onPress: onSubmit,
          disabled: !isAccepted || isError || loading || submitting,
          loading: submitting,
          amount: {
            value: totalAmount,
            currency: currency,
            textColor: style.amount,
          },
        },
        children: footerChildren,
      }}>
      <View style={style.mainContainer}>
        <CardWithDetails
          header={{
            label: {key: 'neopCards.ConfCardRe.Label1'},
          }}
          data={reasonDetails}
          cellType="keyValCellView"
          skeleton={loading}
        />
        {deliveryLocationDetails.length > 0 && (
          <CardWithDetails
            header={{label: {key: 'neopCards.MadaDelivery.Section1'}}}
            data={deliveryLocationDetails}
            style={style.card}
            cellType="keyValCellView"
            skeleton={loading}
          />
        )}
        {amountDetails.length > 0 && (
          <CardWithDetails
            header={{label: {key: 'neopCards.MadaConf.Title2'}}}
            data={amountDetails}
            style={style.card}
            skeleton={loading}
          />
        )}
      </View>
      {submitting && <Loader style={style.loader} />}
    </ScreenWithScroll>
  );
};

export default React.memo(CardsSettingsReplacementCardConfirmation);
