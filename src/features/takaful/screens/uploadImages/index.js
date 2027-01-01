import React, {useCallback, useMemo, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import BottomStickyButton from 'src/features/sadad/components/bottomStickyButton';
import Screen from 'src/features/sadad/components/screen';
import SingleCarImage from './components/singleCarImage';
import {InfoCard} from 'src/components/InfoCard';
import {PageSpace} from 'src/components';
import {useNavigation, useRoute} from '@react-navigation/core';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {useTheme} from 'src/Theme/useTheme';
import {useDispatch, useSelector} from 'react-redux';
import {setTakafulVehicleImages} from 'urpay/redux/redux.actions';
import {getTakafulVehicleImages} from 'urpay/redux/redux.selectors';
import {cancelPolicyData, onBackPress, resetVehicleImages} from '../../utils';
import BackHandlerPopup from '../../components/backHandlerPopup';
import {Util} from 'src/util';
import style from './style';
import { useStyle } from 'src/Theme/useStyle';
import { Loader } from 'src/components/Loader';

const TakafulUploadImages = () => {
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const route = useRoute();
  const vehicleImagesList = useSelector(getTakafulVehicleImages);
  const [uploadedImage, setUploadedImage] = useState(
    vehicleImagesList?.[0] || {
      frontSide: null,
      leftSide: null,
      rearSide: null,
      rightSide: null,
    }
  );
  const [isCrossClicked, setIsCrossClicked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const isAnySideMissing = Object.values(uploadedImage).some((value) => !value);
  const dispatch = useDispatch();
  const modalRef = useRef();

  const doseSubmitted =
    vehicleImagesList != null && vehicleImagesList.length !== 0;
    
  const data = useMemo(
    () => [
      {
        name: 'frontSide',
        label: t('Takaful.Car.Button1'),
        icon: 'frontSideCard',
        index: 1,
      },
      {
        name: 'leftSide',
        label: t('Takaful.Car.Button2'),
        icon: 'leftSideCar',
        index: 3,
      },
      {
        name: 'rearSide',
        label: t('Takaful.Car.Button3'),
        icon: 'rearSideCar',
        index: 2,
      },
      {
        name: 'rightSide',
        label: t('Takaful.Car.Button4'),
        icon: 'RightSideCar',
        index: 4,
      },
    ],
    [t]
  );

  const navigation = useNavigation();

  const onPressBack = useCallback(async () => {
    const cameFromTakafulSummary =
      route.params.from === PrivateRoutes.TAKAFUL.SUMMARY;

    if (doseSubmitted && cameFromTakafulSummary) {
      setIsCrossClicked(false);
      modalRef?.current.open();
    } else {
      navigation.goBack();
    }
  }, [route, doseSubmitted, navigation, modalRef, setIsCrossClicked]);

  const onPressButton = useCallback(async () => {  
    await dispatch(setTakafulVehicleImages([uploadedImage]));
    navigation.navigate(PrivateRoutes.TAKAFUL.SUMMARY, {
      ...route.params,
      vehicleImages: uploadedImage,
    });
  }, [dispatch, uploadedImage, navigation, route?.params]);

  const backPressAction = useCallback(async () => {
     setIsLoading(true)
    await cancelPolicyData(
      route.params.cancelData,
      isCrossClicked,
      route.params.lastQuotationApi.productCode,
      route,
      true
    );
    resetVehicleImages();
    setIsLoading(false)
  }, [route, isCrossClicked]);

  const onCrossPress = useCallback(async () => {
    setIsLoading(true)
    if (doseSubmitted) {
      await resetVehicleImages();

      if (route.params.from === PrivateRoutes.TAKAFUL.SUMMARY) {
        await cancelPolicyData(
          route.params.cancelData,
          isCrossClicked,
          route.params.lastQuotationApi.productCode,
          route,
          true
        );
      }
    }

    setIsLoading(false)
    navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
  }, [doseSubmitted, route, isCrossClicked]);

  return (
    <Screen
      title={t('Takaful.Car.Section')}
      headerText={t(['TakafulMotorInsurance.Header'])}
      description={t('Takaful.Car.Description')}
      withHeaderRightIcon
      onBackPress={onPressBack}
      onCrossPress={() => {
        onBackPress(true, setIsCrossClicked, modalRef);
      }}>
      <View style={styles.mainWarper}>
        {data.map((item, index) => {
          return (
            <SingleCarImage
              key={index}
              label={item.label}
              icon={item.icon}
              name={item.name}
              index={item.index}
              setUploadedImage={setUploadedImage}
              uploadedImage={uploadedImage}
              route={route}
              doseSubmitted={doseSubmitted}
            />
          );
        })}
      </View>
      <PageSpace size={16} />
      <InfoCard message={t('Takaful.Car.Hint2')} index={0} withIcon />
      <BottomStickyButton
        label={!doseSubmitted ? 'general.submit' : 'Back.Button'}
        onPress={onPressButton}
        disabled={isAnySideMissing}
      />
      <BackHandlerPopup
        modalRef={modalRef}
        crossPress={isCrossClicked}
        setIsCrossClicked={setIsCrossClicked}
        backPressAction={backPressAction}
        onCrossPress={onCrossPress}
      />
      <Loader visible={isLoading} />
    </Screen>
  );
};

export default TakafulUploadImages;
