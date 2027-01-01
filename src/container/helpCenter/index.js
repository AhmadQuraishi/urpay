// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View, ScrollView} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {AppHeader} from '../../components/AppHeader';
import styles from './style';
import {Questions} from './questions';
import {Categories} from '../helpCenter.categories';
import {Footer} from '../helpCenter.footer';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const HelpCenter = (props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const [search, openSearch] = React.useState(false);
  const [searchKey, setSearchKey] = React.useState(null);
  const [loading, setloading] = React.useState(false);
  const [apiData, setAPIData] = React.useState();
  const timeoutVar = React.useRef(null);

  React.useEffect(() => {
    getData();
    dispatch(SetIsTabsShowing(false));
    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  }, []);

  const onSelectSearch = (id) => {
    openSearch(false);
    setAPIData(searchKey);
  };

  React.useEffect(() => {
    getData();
  }, []);

  const getData = React.useCallback(async () => {
    let FAQs = [];
    try {
      setloading(true);
      let response = await API.API_Calls.HelpCenter.getMostViewed({
        lang: i18n.language === 'ar' ? 'ar' : 'en',
        limit: 5,
        feild: 'answer',
        sortingOrder: -1,
        channels: API.CONSTANTS.HELP_CENTER_CHANNELS.CONSUMER,
      });
      if (response.withError === true) {
        setloading(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      // response.body.map((d, index) => {
      //     if (d.contentType === 'QS') {
      //         FAQs.push(d);
      //     }
      // });
      setAPIData(response.body);
      setloading(false);
    } catch (e) {
      console.error(e);
      setloading(false);
    }
  }, []);

  const Search = (val) => {
    if (timeoutVar !== null) {
      clearTimeout(timeoutVar.current);
    }
    timeoutVar.current = setTimeout(async () => {
      if (val !== undefined) {
        if (val.length < 3) {
          return;
        }
        openSearch(true);
        let response = await API.API_Calls.HelpCenter.getSearch(val);
        if (response.withError === true) {
          setloading(false);
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }
        setSearchKey(response.body);
      }
    }, 500);
  };

  const goBack = () => {
    props.navigation.goBack();
  };

  const OnPressViewAll = (route, id) => {
    switch (route) {
      case 'HelpCenter':
        props.navigation.navigate('HelpCenter');
        break;
      case 'FAQ':
        props.navigation.navigate('FAQ');
        break;
      case 'Articles':
        props.navigation.navigate('Articles');
        break;
      case 'Videos':
        props.navigation.navigate('Videos');
        break;
    }
  };

  const getDatabyCategory = async (id) => {
    if (timeoutVar !== null) {
      clearTimeout(timeoutVar.current);
    }
    setloading(true);
    timeoutVar.current = setTimeout(async () => {
      let array = [];
      try {
        let response = await API.API_Calls.HelpCenter.getFAQbyCategories(id);
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }
        if (response.body == undefined) {
          array = [];
        } else if (response.body.length > 5) {
          for (let i = 0; i < 5; i++) {
            array.push(response.body[i]);
          }
        } else {
          array = response.body;
        }
        setAPIData(array);
        setloading(false);
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      }
    }, 1000);
  };

  return (
    <>
      <AppHeader
        icon={'Help'}
        headerText={t('helpCenter.helpCenter')}
        leftIcon={{
          icon: 'Back',
          action: search ? () => openSearch(false) : goBack,
        }}
      />
      <View
        {...getTestId('View.343184e8-c2e4-4520-af2b-1561c9fb337a')}
        style={style.categoriesContainer}>
        <Categories
          {...getTestId('Categories.3905d015-b25e-4a17-8ea9-f56a3bf00313')}
          getDatabyCategory={getDatabyCategory}
        />
      </View>

      <ScrollView
        {...getTestId('ScrollView.80ab1ae7-bce5-4e5c-a99c-f6e6185532e7')}
        showsVerticalScrollIndicator={false}
        style={{backgroundColor: AppStylesV2.background_default}}>
        {loading ? (
          <View
            {...getTestId('View.08518259-b657-4cf1-abe5-7e583f10328b')}
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              height: '100%',
            }}>
            <ActivityIndicator
              {...getTestId(
                'ActivityIndicator.615c28a3-225c-4b5e-8ff4-c373a353394a'
              )}
            />
          </View>
        ) : (
          <>
            <View
              {...getTestId('View.70d370b9-926e-43b0-9a2f-4bb52a180a04')}
              style={style.mainContainer}>
              <Questions
                {...getTestId('Questions.b0e9a84b-370a-48a1-898f-811144fecf14')}
                OnPressViewAll={OnPressViewAll}
                data={apiData}
              />
            </View>
            <Footer
              {...getTestId('Footer.b46c3ba0-9015-4d15-9cba-2a6cee39b2f6')}
            />
          </>
        )}
      </ScrollView>
    </>
  );
};

export default HelpCenter;
