import useBraceletSetPinController from './controller';
import React from 'react';
import Screen from 'src/v2/components/templates/screens/screen';
import {View} from 'react-native';
import Lottie from 'src/v2/components/atoms/media/lottie';
import Title from 'src/v2/components/atoms/title';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import style from './styles';

const BraceletIssuanceNFC: React.FC = () => {
  const {loading} = useBraceletSetPinController();
  const {AppStylesV2} = useTheme();

  const styles = useStyle(style);

  return (
    <>
      <Lottie name={'BraceletNFC'} style={styles.lottie} />
      <Screen
        screenLoader={loading}
        headerProps={{
          type: 'action',
          headerLabel: {key: 'urpayBracelet.Header'},
          closeIndicator: 'POP',
        }}
        style={styles.screen}>
        <View style={styles.titleContainer}>
          <Title
            label={{key: 'Cards.ScanBracelet.Description'}}
            align={'center'}
            textSize={'M'}
            color={AppStylesV2.content_inverted}
          />
        </View>
      </Screen>
    </>
  );
};

export default React.memo(BraceletIssuanceNFC);
