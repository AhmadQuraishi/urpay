import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Dimensions, Image, View} from 'react-native';
import {useDispatch} from 'react-redux';
import {useNavigation, useRoute} from '@react-navigation/core';

import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';

import {PageSpace} from 'src/components';
import Button from 'src/components/ButtonV2';
import Screen from 'src/features/sadad/components/screen';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {useStyle} from 'src/Theme/useStyle';

import style from './style';

const DEVICE_WIDTH = Dimensions.get('screen').width;

const PreviewImage = (props) => {
  const navigation = useNavigation();
  const route = useRoute();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const {
    uploadedImage,
    imageParams,
    ImageSizes,
    afterAdding = false,
    lastQuotationApi,
  } = route.params || {};
  const {name, setUploadedImage, index, label} = imageParams || {};
  const {insuranceRequestId, quotaionId, productCode, vehicleInfo} =
    lastQuotationApi || {};
  const {vehicleId} = vehicleInfo || {};

  const styles = useStyle(style);

  const base64Image = `data:image/JPEG;base64,${uploadedImage?.[name]}`;

  const uploadImage = async () => {
    try {
      setIsLoading(true);

      const uniqueId = Math.floor(10000 + Math.random() * 90000);
      const response = await API.API_Calls.Takaful.uploadImage({
        insuranceRequestId: insuranceRequestId,
        productId: productCode,
        vehicleId: vehicleId,
        quotationId: quotaionId,
        vehicleImages: [
          {imageId: uniqueId, imageTitle: index, imageMedia: base64Image},
        ],
      });
      setIsLoading(false);
      if (response.withError === true) {
        await setUploadedImage((prev) => ({...prev, [name]: null}));
        // throw response;
      } else {
        navigation.navigate(PrivateRoutes.TAKAFUL.CAR_IMAGES, {
          ...route.params,
        });
      }
      navigation.navigate(PrivateRoutes.TAKAFUL.CAR_IMAGES, {
        ...route.params,
      });
    } catch (e) {
      await setUploadedImage((prev) => ({...prev, [name]: null}));
      setIsLoading(false);
      console.log('error:', e);

      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  };
  return (
    <Screen
      withHeaderLeftIcon={false}
      headerText={label}
      withScroll
      withHeaderRightIcon
      onCrossPress={async () => {
        if (!afterAdding) {
          await setUploadedImage((prev) => ({...prev, [name]: null}));
        }
        navigation.navigate(PrivateRoutes.TAKAFUL.CAR_IMAGES, {
          ...route.params,
        });
      }}>
      <View style={styles.previewImageContainer}>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 20,
            width: DEVICE_WIDTH - 16 * 2,
          }}>
          <Image
            style={{
              width: DEVICE_WIDTH - 16 * 2,
              height: 480,
              borderRadius: 20,
            }}
            source={{uri: base64Image}}
          />
        </View>
        <View>
          {afterAdding ? (
            <>
              <Button
                label={t('RemovePhoto.Button')}
                type={'secondary'}
                action={async () => {
                  await setUploadedImage((prev) => ({...prev, [name]: null}));
                  navigation.navigate(PrivateRoutes.TAKAFUL.CAR_IMAGES, {
                    ...route.params,
                  });
                }}
              />
              <PageSpace size={8} />
              <Button
                label={t('RetakePhoto.Button')}
                action={() => {
                  navigation.navigate(PrivateRoutes.TAKAFUL.ADD_IMAGE, {
                    ...route.params,
                  });
                }}
              />
            </>
          ) : (
            <>
              <Button
                label={t('RetakePhoto.Button')}
                type={'secondary'}
                action={() => {
                  navigation.navigate(PrivateRoutes.TAKAFUL.ADD_IMAGE, {
                    ...route.params,
                  });
                }}
              />
              <PageSpace size={8} />
              <Button
                label={t('UsePhoto.Button')}
                action={async () => {
                  await uploadImage();
                  navigation.navigate(PrivateRoutes.TAKAFUL.CAR_IMAGES, {
                    ...route.params,
                  });
                }}
                loading={isLoading}
              />
            </>
          )}
        </View>
      </View>
    </Screen>
  );
};

export default PreviewImage;
