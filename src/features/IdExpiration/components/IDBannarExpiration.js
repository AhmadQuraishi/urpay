//@flow
import React from 'react';
import getTestId from 'urpay/utils/getTestId';
import {useIdExpiration} from '../hooks/useIdExpiration';
import {useKidIdExpiration} from '../hooks/useKidIdExpiration';
import {StyleSheet, View} from 'react-native';
import {PageSpace} from 'urpay/components';
import {InfoCard} from 'src/components/InfoCard';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';

interface IdExpirationProps {
  isItDisplayedInMainDashBoard: boolean;
  isPartOfCard: boolean;
  kidDetails: Object;
}

export const IdExpiration: React.FC<IdExpirationProps> = ({
  isItDisplayedInMainDashBoard = true,
  isPartOfCard = false,
  kidDetails,
}: Props) => {
  const mainDashBoard = useIdExpiration();
  const familyDashBoard = useKidIdExpiration(kidDetails);

  const {AppStylesV2} = useTheme();

  const {showBanner, idStatus, showButton, text, onUpdatePress, isVisitor} =
    isItDisplayedInMainDashBoard ? mainDashBoard : familyDashBoard;
  const {t} = useTranslation();

  if (!showBanner) {
    return null;
  }

  return (
    <View style={isItDisplayedInMainDashBoard ? styles.container : {}}>
      <PageSpace size={30} />
      <InfoCard
        topCornerRadius={isPartOfCard ? 0 : AppStylesV2.border_radius}
        {...getTestId(
          isItDisplayedInMainDashBoard
            ? 'DashboardBanner.76976c27-2422-4d34-8c33-6bdf1c43ef14'
            : 'DashboardBanner.83bb6679-a16a-4ef4-922c-f8b12263312f'
        )}
        message={text}
        textColor={idStatus.textColor}
        iconName={idStatus.iconName}
        bgColor={idStatus.bgColor}
        withIcon
        showButton={showButton}
        buttonLabel={t('Update.Button')}
        onButtonPress={onUpdatePress}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
  },
});
