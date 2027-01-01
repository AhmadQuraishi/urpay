import React from 'react';
import View from 'src/v2/components/atoms/view';
import Screen from 'src/v2/components/templates/screens/screen';
import CardWithDetails from 'src/v2/components/organisms/cardDetails';
import {RouteProp, useNavigation} from '@react-navigation/native';
import {NavigationProp} from '@react-navigation/native';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

import {useCardsContext} from '../../context';
import {useCardsSettingsController} from './controller';
import {AppStylesV2} from 'src/AppV2.style';
import SwitchButton from 'src/v2/components/atoms/switchButton';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import Loader from 'src/v2/components/atoms/loader';
import Text from 'src/v2/components/atoms/text';
import {useCardsContent} from 'src/v2/features/cards/hooks/useCardsContent';

interface CardsSettingsProps {
  route: RouteProp<{params: {index?: number}}, 'params'>;
  navigation: NavigationProp<any>;
}

const CardsSettings: React.FC<CardsSettingsProps> = () => {
  const navigation = useNavigation();
  const {setSelectedCardType, setSourcePage} = useCardsContext();
  const style = useStyle(styles);

  const content = useCardsContent('SETTINGS');

  // Use the controller for all business logic
  const {
    formState,
    IsOnlineEntitled,
    isDigitalCard,
    canReplaceCard,
    canRequestPhysical,
    canTerminateCard,
    switcherAction,
    loading,
  } = useCardsSettingsController();

  return (
    <Screen
      headerProps={{
        headerLabel: content.header,
        closeIndicator: 'POP',
        type: 'default',
      }}>
      <View style={style.container}>
        <View style={style.cardContainer}>
          <Text label={content.section1} />
          <View style={style.switchContainer}>
            {IsOnlineEntitled && formState.eComm !== null && (
              <SwitchButton
                label={{key: 'neopCards.CardsSetting.Toggle1'}}
                iconName="world02"
                iconColor={AppStylesV2.primary}
                value={formState.eComm}
                onValueChange={(value) => {
                  switcherAction('eComm', value);
                }}
                size="medium"
                type="primary"
                switchPosition="end"
                style={style.switchButton}
                backgroundColor={AppStylesV2.button_secondary}
              />
            )}

            <SwitchButton
              label={{key: 'neopCards.CardsSetting.Toggle2'}}
              iconName="withdrawalMoney"
              iconColor={AppStylesV2.primary}
              value={isDigitalCard ? false : formState.atm ?? false}
              onValueChange={(value) => {
                switcherAction('atm', value);
              }}
              size="medium"
              type="primary"
              switchPosition="end"
              disabled={isDigitalCard || formState.atm == null}
              backgroundColor={AppStylesV2.button_secondary}
            />
          </View>
        </View>

        <CardWithDetails
          header={{label: content.section2}}
          onItemPress={(itemId, item) => {
            if (itemId === PrivateRoutes.CARDS.ISSUANCE.ADDRESS) {
              setSourcePage(PrivateRoutes.CARDS.CARDS_SETTINGS);
              setSelectedCardType('PHYSICAL');
            }
            (navigation as any).navigate(itemId);
          }}
          data={[
            {
              id: PrivateRoutes.CARDS.SETTINGS.CHANGE_PIN.NEW_PIN,
              title: content.changePin,
              avatar: {
                size: 'small' as const,
                fill: AppStylesV2.primary,
                iconName: 'card3Dots',
                backgroundColor: AppStylesV2.button_secondary,
              },
            },
            ...(canRequestPhysical
              ? [
                  {
                    id: PrivateRoutes.CARDS.ISSUANCE.ADDRESS,
                    title: content.replacePhysical,
                    avatar: {
                      size: 'small' as const,
                      fill: AppStylesV2.primary,
                      iconName: 'physicalCard',
                      backgroundColor: AppStylesV2.button_secondary,
                    },
                  },
                ]
              : []),
            ...(canReplaceCard
              ? [
                  {
                    id: PrivateRoutes.CARDS.SETTINGS.REPLACEMENT
                      .REPLACEMENT_CARD,
                    title: content.replace,
                    avatar: {
                      size: 'small' as const,
                      fill: AppStylesV2.primary,
                      iconName: content.replaceIcon,
                      backgroundColor: AppStylesV2.button_secondary,
                    },
                  },
                ]
              : []),
            ...(canTerminateCard
              ? [
                  {
                    id: PrivateRoutes.CARDS.SETTINGS.TERMINATE.TERMINATE_CARD,
                    title: content.cancel,
                    avatar: {
                      size: 'small' as const,
                      fill: AppStylesV2.primary,
                      iconName: content.cancelIcon,
                      backgroundColor: AppStylesV2.button_secondary,
                    },
                  },
                ]
              : []),
          ]}
          style={style.cardWithDetails}
        />
      </View>
      {(loading.atm || loading.eComm) && <Loader style={style.loader} />}
    </Screen>
  );
};
export default React.memo(CardsSettings);
