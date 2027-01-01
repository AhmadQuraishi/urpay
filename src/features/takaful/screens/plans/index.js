//@flow
import * as React from 'react';
import {View} from 'react-native';

import {PageSpace} from 'src/components';
import {IndicatorV2} from 'src/components/CardsSliderV2/indicatorV2';
import {HeaderWithSteps} from 'src/components/HeaderWithSteps';
import Carousel from 'src/components/Reanimated.Carousel/carousel';
import BottomStickyButton from 'src/features/sadad/components/bottomStickyButton';
import Screen from 'src/features/sadad/components/screen';
import {Util} from 'src/util';

import PlanItem from './components/planItem';
import useController from './useController';

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} =
  Util.Functions.GetDeviceDimensions();
const itemHeight = SCREEN_HEIGHT * 0.55;
const ITEM_WIDTH = SCREEN_WIDTH - 64;

const TakafulPlans = (): React.Node => {
  const {
    t,
    AppStylesV2,
    plans,
    setPlans,
    loading,
    setLoading,
    onPresNext,
    activeIndex,
    setActiveIndex,
    getPlans,
  } = useController();

  const renderItem = ({item}: Object) => {
    return (
      <PlanItem plan={item} itemWidth={ITEM_WIDTH} itemHeight={itemHeight} />
    );
  };

  return (
    <Screen
      withHeaderRightIcon={false}
      headerText={t('TakafulMotorInsurance.Header')}
      withPadding={false}
      loading={loading}>
      <HeaderWithSteps
        title={t('Takaful.MotorPlan.Title1')}
        subTitle={t('Takaful.MotorPlan.Description1')}
        containerStyle={{paddingHorizontal: AppStylesV2.page_padding}}
      />
      <View>
        <Carousel
          data={plans}
          contentContainerStyle={{
            paddingLeft: AppStylesV2.page_padding,
            flexGrow: 1,
          }}
          renderItem={renderItem}
          itemWidth={ITEM_WIDTH}
          width={SCREEN_WIDTH}
          height={itemHeight}
          onSnapToItem={setActiveIndex}
          showBothCards={true}
        />
        <PageSpace size={30} />
        {!!plans?.length && (
          <IndicatorV2
            activeIndex={activeIndex}
            length={plans?.length}
            duration={250}
            indicatorItemColor={AppStylesV2.border_action}
          />
        )}
        {/* <PageSpace size={100} /> */}
      </View>
      <BottomStickyButton
        label={'Apply.Button'}
        onPress={onPresNext}
        disabled={plans.length < 1 || loading}
      />
    </Screen>
  );
};

export default TakafulPlans;
