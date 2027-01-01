import React from 'react';
import {StyleSheet, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import IconsV2 from 'src/components/IconsV2';
import Text from 'src/components/TextV2/TextV2';
import Config from 'src/features/gameContainer/utils/config';
import {getConsumerShortName} from 'src/features/gameContainer/utils/functions';
import {useTheme} from 'src/Theme/useTheme';
import languageUtil from 'urpay/utils/languageUtil';
import {GameAvatar} from './GameAvatar';
const TopRank = (props) => {
  const {AppStylesV2} = useTheme();
  const instance = Config.getInstance();

  const rankSize = {
    width: props.isTop ? 48 : 12,
    height: props.isTop ? 48 : 12,
    scoreSize: props.isTop ? '24' : '20',
    nameSize: props.isTop ? '14' : '12',
  };

  let userName = languageUtil.translate({
    ar: `${props.data?.firstNameAr} ${props.data?.lastNameInitialAr}****`,
    en: `${props.data?.firstNameEn} ${props.data?.lastNameMaskedEn}`,
  });

  if (props.currentUserRank === props.data?.currentRank) {
    userName = getConsumerShortName(true);
  }

  const avatarChar = languageUtil.translate({
    ar: `${props.data?.firstNameInitialAr}${props.data?.lastNameInitialAr}`,
    en: `${props.data?.firstNameInitialEn}${props.data?.lastNameInitialEn}`,
  });
  return (
    <View style={style.container}>
      <View style={{alignItems: 'center', justifyContent: 'center', zIndex: 1}}>
        {!props.isTop ? (
          <View
            style={{
              backgroundColor: `${AppStylesV2.content_disabled}33`,
              width: 36,
              height: 36,
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: 25,
              top: 8,
            }}>
            <Text color={AppStylesV2.content_inverted} size="16">
              {props.rank}
            </Text>
          </View>
        ) : null}

        {props.isTop ? (
          <FastImage
            source={{uri: instance.getImageUrl('crown')}}
            style={{
              height: rankSize.height,
              width: rankSize.width,
              top: 10,
            }}
          />
        ) : (
          <IconsV2
            style={{top: 8}}
            name={'arrowDownFilled'}
            width={rankSize.width}
            height={rankSize.height}
          />
        )}
      </View>

      <View
        style={{
          width: props.size + 14,
          height: props.size + 14,
          borderRadius: (props.size + 10) / 2,
          borderWidth: 8,
          borderColor: AppStylesV2.background_light_10,
          borderStyle: 'solid',
          justifyContent: 'center',
          marginBottom: 8,
        }}>
        <GameAvatar
          name={avatarChar}
          type="text"
          size={props.size}
          color={AppStylesV2.content_inverted}
          bgColor={props.nameColor}
          fontSize={props.fontSize}
        />
      </View>
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          flexWrap: 'wrap',
          width: 100,
        }}>
        <Text
          size={rankSize.scoreSize}
          align="center"
          style={{width: '100%'}}
          color={AppStylesV2.content_inverted}>
          {props.data?.score}
        </Text>
        <Text
          numberOfLines={2}
          style={{
            flexWrap: 'wrap',
            overflow: 'hidden',
            justifyContent: 'center',
            alignItems: 'center',
          }}
          align="center"
          size={rankSize.nameSize}
          color={AppStylesV2.content_inverted}>
          {userName}
        </Text>
      </View>
    </View>
  );
};

export default TopRank;

const style = StyleSheet.create({
  names: {
    flexDirection: 'row',
    // gap: 8,
  },
  container: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    alignContent: 'center',
  },
  doubleTextContatiner: {flexDirection: 'column', gap: 2},
});
