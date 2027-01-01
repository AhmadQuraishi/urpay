// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {Image, ScrollView, TouchableOpacity, View} from 'react-native';
import axios from 'axios';

import Text from 'src/components/Text';
import Card from 'src/components/Card';
import Icon from 'src/components/Icons';
import style from './style';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes as PRV_Routes} from 'src/routes/RoutesList';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import API from 'src/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useDispatch} from 'react-redux';
import Env from 'src/../env';
import {useTranslation} from 'react-i18next';
import {Util} from 'urpay/utils';
import {Categories as CA} from 'src/components/categoriesHorizantalScroll';
import TextV2 from 'src/components/TextV2';
import {AppStylesV2} from 'src/AppV2.style';

const allImage = require('src/assets/img/All.png');

type Props = {
  selectedCategories({}): void,
};

export const Categories = (props: Props) => {
  const navigation = useNavigation();
  const [categories, setCategories] = React.useState([]);
  const [loading, setLoader] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState();

  const dispatch = useDispatch();
  const {t, i18n} = useTranslation();
  React.useEffect(() => {
    getCategories().then();
    setActiveTab(999);
  }, []);
  const getCategories = async () => {
    try {
      setLoader(true);
      let categories = await API.API_Calls.NGO.getCuisines();
      if (categories.withError === true) {
        dispatch(SetToast(API.getErrorMessage(categories.errorCode), 'danger'));
      } else {
        const categoriesData = categories.body;
        const allObject = {
          id: 999,
          name: `${t('foodPickup.all')}`,
          name_ar: `${t('foodPickup.all')}`,
          image_path: allImage,
          absolute_image_path_type: true,
        };
        categoriesData.unshift(allObject);

        setCategories(categoriesData);
      }
      setLoader(false);
    } catch (e) {
      setLoader(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const searchCall = async (item) => {
    if (item?.id === 999) {
      removeFromSelectedCatg();
      return;
    }
    setActiveTab(item?.id);
    props.selectedCategories(item?.id?.toString());
  };

  const removeFromSelectedCatg = () => {
    setActiveTab(999);
    props.selectedCategories([]);
  };

  return (
    <>
      <View
        {...getTestId('View.51df7bae-2395-493d-92db-2dcf2bac11dc')}
        style={{flexDirection: 'row', justifyContent: 'space-between'}}
      />
      {loading === true ? (
        <View
          {...getTestId('View.5e9e8638-1e24-4967-901d-8bda1383eb57')}
          style={{alignItems: 'center', flex: 1, marginTop: 20}}>
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.25957f74-1517-4323-b8b0-4e3fe5be9e2f'
            )}
            size={'small'}
          />
        </View>
      ) : (
        <View
          {...getTestId('View.f629e8a9-b0e2-4ed2-a845-8118ce86e859')}
          style={{
            //flexDirection: 'row',
            marginLeft: 10,
            marginRight: 10,
          }}>
          <CA
            {...getTestId('CA.feb2f278-f515-4263-9520-70bf960fa563')}
            list={categories}
            categoryStyle={{overflow: 'hidden'}}
            onSelect={searchCall}
            active={activeTab}
          />
        </View>
      )}
    </>
  );
};
