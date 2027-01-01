import React from 'react';
import ResultCard from './resultCard';
import {View} from 'react-native';
import Text from 'src/components/TextV2/TextV2';
import IconsV2 from 'src/components/IconsV2';
import {useTheme} from 'src/Theme/useTheme';
import {t} from 'i18next';
import UserResultCard from './userCard';

const LeaderBorderHeader = (props) => {
  const {AppStylesV2} = useTheme();

  return (
    <View>
      <View style={{paddingBottom: 8}}>
        <Text
          weight="bold"
          color={AppStylesV2.content_heading}
          size="20"
          style={{paddingBottom: 16, paddingHorizontal: 16}}>
          {t('WRGame.Inform.Section1')}
        </Text>
        {!props.hasRank ? (
          <View style={{gap: 16, alignItems: 'center'}}>
            <IconsV2
              name="noRank"
              height={120}
              width={120}
              fill={AppStylesV2.content_paragraph}
            />
            <Text
              weight="light"
              color={AppStylesV2.content_paragraph}
              size="16"
              style={{paddingBottom: 16, paddingHorizontal: 16}}>
              {t('WRGame.Inform.Title')}
            </Text>
          </View>
        ) : (
          <UserResultCard {...props} />
        )}
      </View>

      {props.hasData && (
        <Text
          weight="bold"
          color={AppStylesV2.content_heading}
          size="20"
          style={{paddingBottom: 16, paddingHorizontal: 16}}>
          {t('WRGame.Inform.Section2')}
        </Text>
      )}
    </View>
  );
};

export default LeaderBorderHeader;
