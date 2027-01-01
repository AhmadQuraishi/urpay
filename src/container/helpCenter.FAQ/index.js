// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View, ScrollView, FlatList} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {AppHeader} from '../../components/AppHeader';
import Text from '../../components/Text';
import styles from './style';
import {Categories} from '../helpCenter.categories';
import {Footer} from '../helpCenter.footer';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {Question} from './questions';
import {EmptyView} from '../../components/ListView/emptyView';
import {GradientContainer} from '../../components/GradientContainer';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

const FAQList = (props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const [search, openSearch] = React.useState(false);
  const [searchKey, setSearchKey] = React.useState();
  const [loading, setloading] = React.useState(true);
  const [apiData, setAPIData] = React.useState(null);
  const timeoutVar = React.useRef(null);
  const pageDetails = React.useRef<{
    pageNumber: number,
    recordPerPage: number,
    numberOfRecords: null | number,
  }>({
    pageNumber: 0,
    // recordPerPage: 10,
    // numberOfRecords: 100,
  });

  React.useEffect(() => {
    const {pageNumber} = pageDetails.current;
    getData(pageNumber);
  }, []);

  const getData = async (pageNumber = 0) => {
    try {
      setloading(true);
      let response = await API.API_Calls.HelpCenter.getMostViewed({
        lang: i18n.language === 'ar' ? 'ar' : 'en',
        feild: 'answer',
        //offset: pageNumber * 1,
        limit: 100,
        sortingOrder: -1,
        channels: API.CONSTANTS.HELP_CENTER_CHANNELS.CONSUMER,
      });
      if (response.withError === true) {
        setloading(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));

        return;
      }
      // pageDetails.current = {
      //     ...pageDetails.current,
      //     pageNumber: pageDetails.current.pageNumber + 1,
      // };
      setAPIData(response.body);
      setloading(false);
    } catch (e) {
      setloading(false);
      return;
    }
  };

  const getDatabyCategory = (id) => {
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
        array = response.body;
        setAPIData(array);
        setloading(false);
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      }
    }, 1000);
  };

  const goBack = () => {
    props.navigation.goBack();
  };

  const itemRender = React.useCallback(({item}) => {
    return (
      <Question
        {...getTestId('Question.3b2145d9-3ee7-45a7-9ce3-521aca818c95')}
        item={item}
      />
    );
  }, []);

  return (
    <>
      {/*{search ? <View style={{width: '100%', height: '100%', zIndex: 5}}>
                      <View
{...getTestId('View.968467fd-5c77-4c76-9125-913aeb5fb45e')}
 style={{
                          position: 'absolute',
                          top: 0,
                          backgroundColor: AppStylesV2.background_light,
                          width: '100%',
                          height: '100%',
                      }}></View>
                      <TouchableOpacity
{...getTestId('TouchableOpacity.ab0b2530-8dbe-4f33-9041-d9947bcb7cda')}
 onPress={()=>openSearch(false)} style={style.searchResultContainer}>
                          <Text
{...getTestId('Text.77a45ef4-2117-4e9f-9c77-38a9280d0533')}
 style={{color: AppStylesV2.content_heading}} weight={'light'} size={6}>reault number 1</Text>
                      </TouchableOpacity>
                  </View>
      {/*            :*/}
      <GradientContainer
        {...getTestId('GradientContainer.52ebabb2-92ad-422b-a628-cb9cab13fb69')}
        colors={AppStylesV2.gradiant_color_1}
        style={style.header}>
        <AppHeader
          style={{backgroundColor: 'tranperant'}}
          headerText={t('helpCenter.helpCenter')}
          leftIcon={{icon: 'Back', action: goBack}}
        />
        {/*<View style={style.searchContianer}>*/}
        {/*    /!*<Text size={6} style={{color:AppStylesV2.content_inverted}}>{t('helpCenter.messages.1')}</Text>*!/*/}
        {/*    /!*<InputField placeholder={t('general.search')} onFocusOut={Search} onFocus={()=>openSearch(true)} name={'search'} onChange={Search} style={{marginTop:10}}/>*!/*/}
        {/*</View>*/}
      </GradientContainer>
      <View
        {...getTestId('View.96e2c10a-0975-44f3-a998-811598db5973')}
        style={style.categoriesContainer}>
        <Categories
          {...getTestId('Categories.3ac84ae5-db8e-4433-8998-1d25bfceab59')}
          getDatabyCategory={getDatabyCategory}
        />
      </View>
      <ScrollView
        {...getTestId('ScrollView.248d2b2c-70f7-41d6-8bf7-2c5ef9a1cecd')}
        showsVerticalScrollIndicator={false}
        style={{backgroundColor: AppStylesV2.background_light}}>
        {loading ? (
          <View
            {...getTestId('View.73f05b72-e610-4777-a1bd-59a02ae782d1')}
            style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <ActivityIndicator
              {...getTestId(
                'ActivityIndicator.0a5626a3-074e-4ca3-ac0b-d5d15541455d'
              )}
            />
          </View>
        ) : (
          <>
            <View
              {...getTestId('View.9b9efe67-2129-4954-bdd3-a64e799a73e4')}
              style={style.mainContainer}>
              <View
                {...getTestId('View.e4f45489-6ef4-40b7-84ac-4c99d43fc966')}
                style={style.questionsTitle}>
                <View
                  {...getTestId('View.a6a9b5cb-65b6-4b4f-bd18-bcbd4071804b')}
                  style={style.labelsContainer}>
                  <Text
                    {...getTestId('Text.ed43f7f2-2cca-47d2-aae1-d2c533bad77a')}
                    style={style.Label}
                    weight={'bold'}
                    size={4}>
                    {t('helpCenter.FAQ')}
                  </Text>
                </View>
              </View>
              {/*<ListView data={apiData} isSectionList={false}*/}
              {/*          renderComponent={itemRender}*/}
              {/*          onRefresh={onRefresh}/>*/}
              <FlatList
                {...getTestId('FlatList.c2bd5f20-8bf5-44f8-b5ec-ef2a201e0beb')}
                data={apiData}
                renderItem={itemRender}
                onEndReachedThreshold={0.1}
                ListEmptyComponent={EmptyView}
                keyExtractor={(item) => {
                  return item?.id;
                }}
              />
            </View>
            <Footer
              {...getTestId('Footer.9c8caf02-41fe-4bfb-87f1-0d57001abe9f')}
            />
          </>
        )}
      </ScrollView>
    </>
  );
};

export default FAQList;
