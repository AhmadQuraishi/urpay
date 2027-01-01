import {useCallback} from 'react';
import {BackHandler, View} from 'react-native';
import {useFocusEffect} from '@react-navigation/core';

import {PageSpace} from 'urpay/components';

import {HeaderWithSteps} from 'src/components/HeaderWithSteps';

import Text from 'src/components/TextV2/TextV2';
import BottomStickyButton from 'src/features/sadad/components/bottomStickyButton';
import Screen from 'src/features/sadad/components/screen';
import {PrivateRoutes} from 'src/routes/RoutesList';

import useController from './useController';
import BackHandlerPopup from '../../components/backHandlerPopup';
import Bullet from '../../components/bullet/bullet';
import {PLAN_DETAILS} from '../../constants';
import { ExpandedList_ItemWithAmount } from '../../components/ExpandedListItemWithAmount';

const TakafulCoverage = () => {
  const {
    t,
    AppStylesV2,
    selectedPkg,
    isLoading,
    isCrossClicked,
    plans,
    modalRef,
    onSelectPackage,
    onBackPress,
    onPressNext,
    navigation,
    route,
    isButtonLoading
  } = useController();

  const withChildComponent = () => {
    return selectedPkg.benefits.map((item) => {
      return (
        <View
          style={{flexDirection: 'row', alignItems: 'center', marginTop: 24}}>
          <Bullet />
          <Text size={16} color={AppStylesV2.content_inverted}>
            {item}
          </Text>
        </View>
      );
    });
  };

  useFocusEffect(
    useCallback(() => {
      const onPress = () => {
        onBackPress();
        return true; // Prevent default behavior
      };

      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        onPress
      );
      return () => subscription.remove();
    }, [onBackPress])
  );

  return (
    <>
      <Screen
        withHeaderRightIcon
        headerText={t(['TakafulMotorInsurance.Header'])}
        withScroll
        onBackPress={() => {
          onBackPress(false);
        }}
        onCrossPress={() => {
          onBackPress(true);
        }}
        loading={isLoading}>
        <HeaderWithSteps
          title={t('Takaful.CovaragM.Title1')}
          withCircularProgress={{
            stepNo: 3,
            numOfSteps: 4,
            text: t('Takaful.Steps.Hint3'),
          }}
          containerStyle={{marginBottom:0}}
        />
        <BackHandlerPopup
          modalRef={modalRef}
          crossPress={isCrossClicked}
          backPressAction={() =>
            navigation.navigate(PrivateRoutes.TAKAFUL.VEHICLE_FORM, {
              ...route.params,
            })
          }
        />
        <ExpandedList_ItemWithAmount
          changeCardColor
          selectedItem={selectedPkg}
          onPress={onSelectPackage}
          data={plans || []}
          style={{paddingVertical: 10}}
          withChildComponent={withChildComponent}
          childColor={PLAN_DETAILS[selectedPkg?.PlaneName]?.colors}
          lineColors={PLAN_DETAILS[selectedPkg?.PlaneName]?.lineColors}
        />
        <PageSpace size={100} />
      </Screen>
      <BottomStickyButton
        disabled={isLoading || plans.length == 0 || !selectedPkg}
        onPress={onPressNext}
        loading={isButtonLoading}
      />
    </>
  );
};

export default TakafulCoverage;
