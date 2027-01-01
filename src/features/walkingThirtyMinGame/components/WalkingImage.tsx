import React from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import Text from 'src/components/TextV2/TextV2';
import {useStyle} from 'src/Theme/useStyle';
import ShowCircle from '../components/ShowCircle';
import {useTheme} from 'src/Theme/useTheme';
import IconsV2 from 'src/components/IconsV2';
import {getScreenHight, getScreenWidth} from 'urpay/utils/dimensionsUtil';

const WalkingImage = ({walkingData}) => {
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  return (
    <>
      <View style={style.container}>
        <Text size="46" color={AppStylesV2.content_inverted} weight="bold">
          {t('WRGame.Done.Title1')}
        </Text>
        <View style={{width: '60%', height: '50%', minHeight: '40%'}}>
          <IconsV2 name="LiveWellShare" width={254} height={250} />
        </View>
        <View style={{position: 'absolute', zIndex: -1}}>
          <IconsV2
            width={getScreenWidth()}
            height={getScreenHight()}
            style={[
              {
                opacity: 0.2,
              },
            ]}
            name={'isolatedRays'}
          />
        </View>
        <Text
          size="16"
          color={AppStylesV2.content_inverted}
          style={{marginVertical: 6}}>
          {t('IntTransfer.SuccessMsg.Description')}
        </Text>
        <View style={style.metricsContainer}>
          <ShowCircle
            iconName="walkSteps"
            value={walkingData?.steps?.toFixed?.(0)}
            unit={t('WRGame.Zone.Label1')}
            noCircle
          />
          <ShowCircle
            iconName="roadWay"
            value={(walkingData?.distance / 1000)?.toFixed?.(2)}
            unit={t('WRGame.Zone.Label2')}
            noCircle
          />
          <ShowCircle
            iconName="caloriesIcon"
            value={walkingData?.calories?.toFixed?.(0)}
            unit={t('WRGame.Zone.Label3')}
            noCircle
          />
        </View>
      </View>
    </>
  );
};

const styles = () =>
  StyleSheet.create({
    container: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingTop: 50,
    },
    metricsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-evenly',
      marginTop: 14,
      width: '100%',
    },
  });

export default WalkingImage;
