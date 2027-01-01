import * as React from 'react';
import {View} from 'react-native';

import {PageSpace} from 'urpay/components';

import Card from 'src/components/CardV2';
import {HeaderWithSteps} from 'src/components/HeaderWithSteps';
import Images from 'src/components/images';
import LabelValueColumn from 'src/components/LabelValueV2/LabelValueColumn';
import Text from 'src/components/TextV2/TextV2';
import BottomStickyButton from 'src/features/sadad/components/bottomStickyButton';
import Screen from 'src/features/sadad/components/screen';
import {getCurrentAppTheme} from 'src/Theme/util';

import useController from './useController';

const TakafulVehicleDetails = () => {
  const {t, AppStylesV2, style, data, onPressNext, arPlateNumber, VehicleInfo} =
    useController();
  const {isDark} = getCurrentAppTheme();
  return (
    <Screen
      withHeaderRightIcon
      headerText={t(['TakafulMotorInsurance.Header'])}>
      <HeaderWithSteps
        subTitle={''}
        title={t('Takaful.VehicleD.Title1')}
        withCircularProgress={{
          stepNo: 2,
          numOfSteps: 4,
          text: t('Takaful.SecStep.Hint1'),
        }}
        containerStyle={{marginBottom: 0}}
      />
      <View style={style.container}>
        <View style={style.innerContainer}>
          <View>
            <Text size={33} style={style.plateText}>
              {arPlateNumber}
            </Text>
            <PageSpace size={5} />

            <Text size={33} align={'center'} style={{letterSpacing: 4}}>
              {VehicleInfo?.plateNumber}
            </Text>
          </View>

          <View style={style.flagIconContainer}>
            <Images
              width={62}
              height={69}
              name={isDark ? 'KsaFlag@dark' : 'KsaFlag@light'}
            />
          </View>

          <View style={style.plateTextGroup}>
            <View style={style.plateTextWrapper}>
              <Text size={33} weight={'light'}>
                {VehicleInfo?.plateText1Ar}
              </Text>
              <PageSpace size={5} />
              <Text size={33} weight={'light'}>
                {VehicleInfo?.plateText1En}
              </Text>
            </View>
            <View style={style.plateTextWrapper}>
              <Text size={33} weight={'light'}>
                {VehicleInfo?.plateText2Ar}
              </Text>
              <PageSpace size={5} />
              <Text size={33} weight={'light'}>
                {VehicleInfo?.plateText2En}
              </Text>
            </View>
            <View style={style.plateTextWrapper}>
              <Text size={33} weight={'light'}>
                {VehicleInfo?.plateText3Ar}
              </Text>
              <PageSpace size={5} />
              <Text size={33} weight={'light'}>
                {VehicleInfo?.plateText3En}
              </Text>
            </View>
          </View>
        </View>
        <View style={style.rightSideContainer}>
          <Images
            name={isDark ? 'KsaFlag@dark' : 'KsaFlag@light'}
            width={15}
            height={17}
          />
          <Text size={8}>السعودية</Text>
          <Text size={14} style={style.ksAText}>
            K{'\n'}S{'\n'}A
          </Text>
        </View>
      </View>

      <PageSpace size={AppStylesV2.page_padding} />
      <Card withShadow>
        <LabelValueColumn data={data} />
      </Card>
      <BottomStickyButton label={'General.Next'} onPress={onPressNext} />
    </Screen>
  );
};

export default TakafulVehicleDetails;
