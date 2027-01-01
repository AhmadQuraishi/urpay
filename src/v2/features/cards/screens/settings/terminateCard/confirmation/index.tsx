import React, {useMemo, useState} from 'react';
import {View} from 'react-native';
import {useRoute, RouteProp, useNavigation} from '@react-navigation/native';
import {useTheme} from 'src/Theme/useTheme';
import Screen from 'src/v2/components/templates/screens/screen';
import {TermsAndConditions} from 'src/v2/constants/termsAndConditions';
import CheckBox from 'src/v2/components/atoms/checkBox';
import {CHECKBOX_SIZE} from 'src/v2/components/atoms/checkView/constants';
import i18n from 'src/i18next/i18n';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import CardWithDetails from 'src/v2/components/organisms/cardDetails';
import styles from './styles';
import {useStyle} from 'src/Theme/useStyle';
import {LabelTranslationType} from 'src/v2/components/atoms/text';

interface RouteParams {
  selectedReason?: string;
  reasonLabel?: LabelTranslationType;
}

const CardSettingsTerminateCardConfirmation = () => {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<{params: RouteParams}, 'params'>>();
  const {AppStylesV2} = useTheme();

  const {selectedReason, reasonLabel} = route.params || {};

  const [isAccepted, setIsAccepted] = useState(false);
  const style = useStyle(styles);

  const reasonDetails = useMemo(() => {
    return [
      {
        id: '1',
        title: reasonLabel,
        button: {
          id: '1',
          iconName: 'OutlinedEditPen',
          onPress: () => navigation.goBack(),
        },
      },
    ];
  }, [reasonLabel, navigation]);

  const footerChildren = useMemo(() => {
    return (
      <CheckBox
        label={{key: 'Accept.TNC'}}
        checked={isAccepted}
        size={CHECKBOX_SIZE.LARGE}
        onChange={setIsAccepted}
        style={style.checkBoxStyle}
        textSize="S"
        link={{key: 'Terms&Conditions.Button'}}
        url={TermsAndConditions.CardsTermsUrl}
      />
    );
  }, [isAccepted, style]);

  return (
    <Screen
      headerProps={{
        headerLabel: {key: 'Confirmation.Header'},
        closeIndicator: 'POP',
        type: 'default',
      }}
      footerProps={{
        horizontal: true,
        primaryButton: {
          label: {key: 'Confirmation.Button'},
          onPress: () => {
            (navigation as any).navigate(
              PrivateRoutes.CARDS.SETTINGS.TERMINATE
                .TERMINATE_CARD_VerfificationCode,
              {
                selectedReason: selectedReason,
                reasonLabel: reasonLabel,
              }
            );
          },
          disabled: !isAccepted,
        },
        children: footerChildren,
      }}>
      <View style={style.mainContainer}>
        <CardWithDetails
          header={{
            label: {key: 'neopCards.TerminationConf.Title'},
          }}
          data={reasonDetails}
          cellType="keyValCellView"
          style={style.card}
        />
      </View>
    </Screen>
  );
};

export default React.memo(CardSettingsTerminateCardConfirmation);
