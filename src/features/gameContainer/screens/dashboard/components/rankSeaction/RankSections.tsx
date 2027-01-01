import {t} from 'i18next';
import React from 'react';
import {Platform, StyleSheet, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import Button from 'src/components/ButtonV2';
import Text from 'src/components/TextV2/TextV2';
import {avatarColor} from 'src/features/gameContainer/utils/functions';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {getScreenHight, getScreenWidth} from 'urpay/utils/dimensionsUtil';
import TopRank from '../topRank/TopRank';
import RankSectionSkeleton from './RankSectionSkeleton';
import Config from 'src/features/gameContainer/utils/config';
const RankSection = (props) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(createStyles);
   const instance = Config.getInstance();

  const {data = [], buttonLable = {}, currentUserRank} = props;
  let displayData = [];
  const defaultObject = {
    firstNameAr: '-',
    lastNameMaskedAr: '-',
    firstNameEn: '-',
    lastNameMaskedEn: '-',
    firstNameInitialAr: '-',
    firstNameInitialEn: '-',
    lastNameInitialAr: '-',
    lastNameInitialEn: '-',
    rank: '-',
    score: '-',
    gender: 'M',
    currentRank: '-',
  };
  if (data.length === 0) {
    displayData = [defaultObject, defaultObject, defaultObject]; // center the only item
  } else if (data.length === 1) {
    displayData = [defaultObject, data[0], defaultObject]; // center the only item
  } else if (data.length === 2) {
    displayData = [data[1], data[0], defaultObject]; // left and right
  } else {
    displayData = [data[1], data[0], data[2]];
  }
  const rankProps = [
    {
      size: getScreenWidth(25),
      nameColor: avatarColor(displayData?.[0]?.gender),
      rank: displayData?.[0]?.currentRank || 2,
      fontSize: 34,
    },
    {
      size: getScreenWidth(30),
      nameColor: AppStylesV2.secondary_green_600,
      fontSize: 44,
      isTop: true,
    },
    {
      size: getScreenWidth(25),
      nameColor: avatarColor(displayData?.[2]?.gender),
      rank: displayData?.[2]?.currentRank || 3,
      fontSize: 34,
    },
  ];

  const heightImage = Platform.select({
    ios: getScreenHight(57),
    android: getScreenHight(57),
  });
  return props.data ? (
    <FastImage
      style={[
        styles.contentContainer,
        {
          height: Math.max(heightImage, 440),
          paddingTop: AppStylesV2.page_padding,
        },
      ]}
      source={{uri: props.backgroundImage}}
      resizeMode={FastImage.resizeMode.cover}>
      <View style={styles.overlay}>
        <Text
          align="center"
          size="12"
          style={styles.text}
          color={AppStylesV2.content_inverted}>
          {t('AdhaEid.Time.Hint')}
        </Text>
        <View style={styles.metricsRow}>
          {displayData.map((item, index) =>
            item ? (
              <TopRank
                key={index}
                data={item}
                size={rankProps[index].size}
                nameColor={rankProps[index].nameColor}
                rank={rankProps[index]?.rank}
                currentUserRank={currentUserRank}
                isTop={rankProps[index]?.isTop ?? false}
                fontSize={rankProps[index]?.fontSize}
              />
            ) : (
              <View key={index} style={{flex: 1}} /> // empty space filler
            )
          )}
        </View>
      </View>
      {instance.isMoreLivesEnabled() ? (
        <Button
          label={buttonLable.text}
          action={buttonLable.action}
          type="primary"
          disabled={buttonLable.disabled}
        containerStyle={styles.button}
        size="medium"
      />
    ) : null}
    </FastImage>
  ) : (
    <RankSectionSkeleton />
  );
};

const createStyles = (AppStylesV2) =>
  StyleSheet.create({
    contentContainer: {
      paddingHorizontal: 16,
      backgroundColor: AppStylesV2.background_action,
      borderBottomLeftRadius: 32,
      borderBottomRightRadius: 32,
      overflow: 'hidden',
      flex: 1,
    },
    overlay: {
      flex: 1,
      justifyContent: 'center',
    },
    metricsRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 18,
    },
    button: {
      position: 'absolute',
      bottom: AppStylesV2.page_padding,
      left: AppStylesV2.page_padding,
      right: AppStylesV2.page_padding,
    },
    text: {
      paddingTop: 18,
      paddingBottom: 4,
    },
  });

export default React.memo(RankSection);
