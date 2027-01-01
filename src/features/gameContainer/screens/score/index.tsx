import {t} from 'i18next';
import {View} from 'react-native';
import FastImage from 'react-native-fast-image';
import {AppHeader} from 'src/components/AppHeaderV2';
import Button from 'src/components/ButtonV2';
import Text from 'src/components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';
import ScoreBanner from './components/ScoreBanner';
import languageUtil from 'urpay/utils/languageUtil';

import useController from './useController';
import Config from '../../utils/config';

const Score = (props) => {
  const {AppStylesV2} = useTheme();
  const {
    goBackToDashBoard,
    palyAgaing,
    screenSize,
    leftIcon,
    rightIcon,
    buttonLabel,
    backgroundImage,
  } = useController(props);
  const instance = Config.getInstance();
  return (
    <FastImage
      style={[
        {
          backgroundColor: AppStylesV2.background_action,
          flex: 1,
          justifyContent: 'center',
        },
      ]}
      source={{uri: backgroundImage}}>
      <AppHeader
        style={{paddingBottom: 65}}
        headerText={t('Eidiya.Try.Header')}
        leftIcon={leftIcon}
        rightIcon={rightIcon}
        type="ACTION"
        headerBackground="transparent"
      />

      <View
        style={{
          position: 'relative',
          flex: 1,
          padding: AppStylesV2.page_padding,
        }}>
        <ScoreBanner
          totalScore={props.route?.params?.response?.score}
          lastRoundScore={props.route?.params?.score}
          hideLastRoundScore={false}
          iconUrl={instance.getImageUrl('sheepFace')}
        />
      </View>
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',

          width: screenSize.width,
          height: screenSize.height * 0.4,
          // paddingVertical: 12,
        }}>
        <FastImage
          resizeMode="contain"
          style={[{width: '100%', height: '100%'}]}
          source={{uri: instance.getImageUrl('scoreScreenMainImage')}}
        />
      </View>
      <View style={{padding: AppStylesV2.page_padding}}>
        <Text
          size="16"
          color={AppStylesV2.content_inverted}
          style={{paddingVertical: AppStylesV2.page_padding}}
          align="center">
          {t('AdhaEid.Score.Title1')}
        </Text>

        <Button
          label={languageUtil.t('ViewLeaderboard.Button')}
          type="secondary"
          action={goBackToDashBoard}
        />

        <View style={{paddingVertical: 12}}>
          {instance.isMoreLivesEnabled() ? 
          <Button
            label={buttonLabel.text}
            action={buttonLabel.action}
            type="primary"
            disabled={buttonLabel.disabled}
          /> : null}
        </View>
      </View>
    </FastImage>
  );
};

export default Score;
