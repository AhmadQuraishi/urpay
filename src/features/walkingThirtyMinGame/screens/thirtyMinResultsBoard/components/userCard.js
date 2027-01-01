import {t} from 'i18next';
import React from 'react';
import {StyleSheet, View} from 'react-native';
import {useSelector} from 'react-redux';
import {Avatar} from 'src/components/Avatar';
import Card from 'src/components/CardV2';
import Text from 'src/components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';
import {
  getUserFirstNameAndLastNameBasedOnLang,
  getUserGender,
} from 'urpay/redux/redux.selectors';
import languageUtil from 'urpay/utils/languageUtil';

const UserResultCard = ({currentRank, kilometersWalked}) => {
  const {AppStylesV2} = useTheme();
  const userName = useSelector(getUserFirstNameAndLastNameBasedOnLang);
  const gender = useSelector(getUserGender);

  return (
    <Card backgroundColor={AppStylesV2.background_light} style={style.card}>
      <View style={style.container}>
        <Avatar
          name={userName}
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

export default UserResultCard;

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
