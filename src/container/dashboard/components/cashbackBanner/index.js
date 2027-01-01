//@flow
import Images from 'src/components/images';
import {Pressable, StyleSheet, View} from 'react-native';
import TextV2 from 'src/components/TextV2';
import {PrivateRoutes} from 'src/routes/RoutesList';
import Icon from 'src/components/IconsV2';
import * as React from 'react';
import styles from './styles';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {useNavigation} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';

export const CashbackBanner = (): React.Node => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const navigation = useNavigation();
  const {t} = useTranslation();

  const onPress = () =>
    navigation.navigate(PrivateRoutes.DASHBOARD.TRANSACTIONS_GAMES_LIST);

  return (
    <Pressable onPress={onPress} style={style.banner}>
      <Images name={'CashbackBanner'} style={StyleSheet.absoluteFill} />
      <View style={style.leftBanner}>
        <TextV2 size={16} color={AppStylesV2.content_inverted}>
          {t('neoCards.Progress.Title1')}
        </TextV2>
        <TextV2 size={12} color={AppStylesV2.content_inverted}>
          {t('neoCards.ProgrSS.Des')}
        </TextV2>
      </View>
      <View style={style.comingSoon}>
        <TextV2 size={14} color={AppStylesV2.content_secondary} weight={'bold'}>
          {t('PlayNow.Button')}
        </TextV2>
        <Icon
          name={'ArrowRight'}
          fill={AppStylesV2.content_secondary}
          stroke={AppStylesV2.content_secondary}
          width={12}
          height={12}
        />
      </View>
    </Pressable>
  );
};
