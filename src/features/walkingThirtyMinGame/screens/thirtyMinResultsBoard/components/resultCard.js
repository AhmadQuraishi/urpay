import {t} from 'i18next';
import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Avatar} from 'src/components/Avatar';
import Card from 'src/components/CardV2';
import Text from 'src/components/TextV2/TextV2';
import i18n from 'src/i18next/i18n';
import {useTheme} from 'src/Theme/useTheme';
import languageUtil from 'urpay/utils/languageUtil';

const ResultCard = ({
  firstNameMaskedAr,
  firstNameMaskedEn,
  firstNameInitialAr,
  firstNameInitialEn,
  lastNameMaskedEn,
  firstNameAr,
  lastNameMaskedAr,
  firstNameEn,
  currentRank,
  gender,
  kilometersWalked,
}) => {
  const {AppStylesV2} = useTheme();

  const userName = languageUtil.translate({
    ar: `${firstNameAr} ${lastNameMaskedAr}`,
    en: `${firstNameEn} ${lastNameMaskedEn}`,
  });

  const avatarChar = languageUtil.translate({
    ar: `${firstNameInitialAr}`,
    en: `${firstNameInitialEn}`,
  });

  return (
    <Card backgroundColor={AppStylesV2.background_light} style={style.card}>
      <View style={style.container}>
        <Avatar
          name={avatarChar}
          type="text"
          size={42}
          color={AppStylesV2.content_inverted}
          bgColor={
            gender === 'F' ? AppStylesV2.secondary_pink : AppStylesV2.primary
          }
        />

        <View style={style.doubleTextContatiner}>
          <Text size="15" weight="bold">
            {userName}
          </Text>

          <Text weight="light" size="12">
            {t('WRGame.Lead.Label4')} # {currentRank}
          </Text>
        </View>
      </View>
      <Text weight="regular" size="16" color={AppStylesV2.content_positive}>
        {kilometersWalked} km
      </Text>
    </Card>
  );
};

export default ResultCard;

const style = StyleSheet.create({
  card: {
    marginBottom: 16,
    marginRight: 16,
    marginLeft: 16,
    height: 72,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },

  names: {
    flexDirection: 'row',
    gap: 8,
  },
  container: {flexDirection: 'row', alignItems: 'center', gap: 10},
  doubleTextContatiner: {flexDirection: 'column', gap: 2},
});
