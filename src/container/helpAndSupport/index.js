//@flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import TextV2 from '../../components/TextV2';
import {FlatList, Linking, Platform, View} from 'react-native';
import {SummeryPageWrapper} from '../../components/summaryWrapper';
import {AppHeader} from '../../components/AppHeaderV2';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import ButtonV2 from '../../components/ButtonV2';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {EmptyView} from '../../components/ListView/emptyView';
import API from '../../api';
import {useDispatch} from 'react-redux';
import {Question} from '../helpCenter.FAQ/questions';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import {PrivateRoutes as PRV} from '../../routes/RoutesList';
import Icon from '../../components/IconsV2';

import {SetToast} from 'urpay/redux/redux.actions';
import {EntitlementWrapper} from '../../components/entitlementWrapper';
import {Util} from 'urpay/utils';
import {Loader} from '../../components/Loader/Loader.tsx';
import FloatButton from 'src/components/floatingButton';
import {useTheme} from 'src/Theme/useTheme';

const Index = (): React$Node => {
  const {AppStylesV2} = useTheme();
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const callRef = React.useRef(null);
  const [apiData, setAPIData] = React.useState(null);
  const timeoutVar = React.useRef(null);
  const [maxOpenedTicketLimit, setMaxOpenedTicketLimit] = React.useState(0);
  const [loading, setLoading] = React.useState(false);
  const pageDetails = React.useRef<{
    pageNumber: number,
    recordPerPage: number,
    numberOfRecords: null | number,
  }>({
    pageNumber: 0,
    recordPerPage: 10,
    numberOfRecords: 100,
  });

  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    const {pageNumber} = pageDetails.current;
    getMaxAllowedOpenTicket();
    getData(pageNumber);
  }, []);
  const getMaxAllowedOpenTicket = async () => {
    try {
      await Util.Functions.fetchRemoteConfig();
      const maxTicketsLimit = Util.RemoteConfig.getMaxOpenedTicket();
      setMaxOpenedTicketLimit(maxTicketsLimit);
    } catch (err) {
      dispatch(SetToast(API.getErrorMessage(err.errorCode), 'danger'));
    }
  };

  const checkLimit = async () => {
    let canUserCreateTicket = false;
    try {
      setLoading(true);
      const response = await API.API_Calls.HelpAndSupport.getTicketList({
        statusCategory: 'Opened',
        offset: 0,
        limit: maxOpenedTicketLimit,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }

      canUserCreateTicket = response?.body?.count < maxOpenedTicketLimit;
    } catch (err) {
      if (err.errorCode === 'E219030') {
        canUserCreateTicket = true;
        return;
      }
      canUserCreateTicket = false;
    } finally {
      setLoading(false);
      if (canUserCreateTicket) {
        navigation.navigate(PRV.HELP_AND_SUPPORT.CATEGORY_SELECTION);
      } else {
        dispatch(SetToast(t('Help.OpenLimiit.ErrorMsg'), 'danger'));
      }
    }
  };

  const getData = async (pageNumber: number = 0) => {
    try {
      let response = await API.API_Calls.HelpCenter.getMostViewed({
        lang: i18n.language === 'ar' ? 'ar' : 'en',
        feild: 'answer',
        //offset: pageNumber * 1,
        limit: 50,
        sortingOrder: -1,
        channels: API.CONSTANTS.HELP_CENTER_CHANNELS.CONSUMER,
      });

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      pageDetails.current = {
        ...pageDetails.current,
        pageNumber: pageDetails.current.pageNumber + 1,
      };
      setAPIData(response.body);
    } catch (e) {
      return;
    }
  };

  const itemRender = React.useCallback(({item, index}) => {
    return (
      <Question
        {...getTestId('Question.d405bd88-6260-4c0e-8344-482c22c03ef7')}
        item={item}
        index={index}
      />
    );
  }, []);

  const callNumber = async (phone: string) => {
    let phoneNumber = '';

    if (Platform.OS !== 'android') {
      phoneNumber = `telprompt:${phone}`;
    } else {
      phoneNumber = `tel:${phone}`;
    }

    try {
      const supported = await Linking.canOpenURL(phoneNumber);
      if (!supported) {
        dispatch(
          SetToast(
            API.getErrorMessage('Phone number is not available'),
            'danger'
          )
        );
      } else {
        await Linking.openURL(phoneNumber);
        callRef.current?.close();
      }
    } catch (error) {
      console.error('error with the call:', error);
    }
  };

  return (
    <>
      <SummeryPageWrapper
        {...getTestId(
          'SummeryPageWrapper.13f27c18-d002-4148-bebb-4e4f841deae4'
        )}
        isScrollable={false}>
        <AppHeader
          type="ACTION"
          headerText={t('Help.Center.Header')}
          rightIcon={[
            {
              icon: 'call',
              action: () => callRef.current?.open('top'),
              iconBgColor: AppStylesV2.primary,
            },
          ]}
          leftIcon={{
            icon: 'ArrowLeft',
            action: () => navigation.navigate('dashboard'),
          }}>
          <View
            {...getTestId('View.0c898918-0838-496c-a59e-a135c3148ff5')}
            style={{padding: AppStylesV2.page_padding, flex: 1}}>
            <PageSpace
              {...getTestId('PageSpace.68cbe498-db70-4119-bebd-47f1ec06c4bd')}
              size={40}
            />
            <ButtonV2
              {...getTestId('ButtonV2.4e7b628b-625d-4e5e-bd69-1a2a141368f5')}
              type={'secondary'}
              label={t('CeckMyTickets.Button')}
              action={() => {
                navigation.navigate(PRV.HELP_AND_SUPPORT.SUPPORT_TICKET_LIST);
              }}
              size={'large'}
              icon={'ticketIcon'}
            />
          </View>
        </AppHeader>
        <View
          {...getTestId('View.b99b332b-60db-478b-8427-26bbce55bd4b')}
          style={{
            flex: 1,
            padding: AppStylesV2.page_padding,
            paddingBottom: 29,
            justifyContent: 'space-between',
          }}>
          <TextV2
            {...getTestId('TextV2.e16f0a46-f5f6-4982-b24e-a385828cc213')}
            size={24}
            weight={'regular'}>
            {t('Help.Center.Section')}
          </TextV2>
          <FlatList
            {...getTestId('FlatList.37ff8e9f-a8d7-4595-9f0e-ae4bf23caa58')}
            data={apiData}
            renderItem={itemRender}
            onEndReachedThreshold={0.1}
            ListEmptyComponent={EmptyView}
            keyExtractor={(item) => {
              return item?.id;
            }}
            style={{flex: 1}}
            ListFooterComponent={
              <View
                style={{
                  paddingBottom: '50%',
                }}
              />
            }
          />
          <EntitlementWrapper
            {...getTestId(
              'EntitlementWrapper.c7ce51f7-fcd7-4b33-bc05-dd8c9b221f75'
            )}
            pageKey={Util.Constants.ITEM_ENTITLEMENTS.HELP_AND_SUPPORT}
            action={'hide'}>
            <FloatButton
              {...getTestId('ButtonV2.f1ddf0d4-9215-4004-93c4-cae712e91279')}
              label={t('CreateTickets.Button')}
              onPress={checkLimit}
              type="primary"
            />
          </EntitlementWrapper>
        </View>
      </SummeryPageWrapper>

      <SliderModalV2
        {...getTestId('SliderModalV2.baeead85-3d22-4fe8-9f0e-4a72fbd5a7f8')}
        ref={callRef}
        // header={' '}
        snapPoint={100}
        selectedHeightIndex={1}
        maxHeight={450}
        headerLineWidth={80}>
        <View
          {...getTestId('View.abd4cb5f-df17-4494-a6e1-b690dc93a21f')}
          style={{
            height: '100%',
            width: '100%',
            alignItems: 'center',
            padding: AppStylesV2.page_padding,
          }}>
          <Icon
            {...getTestId('Icon.32b13d64-287d-443a-abef-b7364326b3f1')}
            name={'callOutGoing'}
            width={100}
            height={100}
          />
          <View
            {...getTestId('View.694af4e6-4508-448a-8154-1e4af9b9c377')}
            style={{marginTop: 15}}>
            <TextV2
              {...getTestId('TextV2.5d91af54-88f4-418d-8242-e4c2301c60ae')}
              align={'center'}
              size={25}>
              {t('Help.Call.Title')}
            </TextV2>
            <PageSpace
              {...getTestId('PageSpace.1f3e5e6e-035d-4878-9c24-f28f0aabe7f0')}
            />
            <TextV2
              {...getTestId('TextV2.102241d3-bd2b-4747-a1dc-ce68575aa828')}
              align={'center'}
              size={18}
              color={AppStylesV2.content_paragraph}
              weight={'light'}>
              {t('Help.Call.Description')}
            </TextV2>
          </View>
          <PageSpace
            {...getTestId('PageSpace.5f0ba73f-a2d5-4397-b83c-c12d7bef34b5')}
            size={40}
          />
          <View
            {...getTestId('View.0fd58c4a-f502-4ecf-8d40-466f053130b5')}
            style={{width: '100%'}}>
            <ButtonV2
              {...getTestId('ButtonV2.f340af6b-c460-4eaa-a958-e0f30138ed05')}
              label={t('InsideKSA.Button')}
              fontStyle={{fontWeight: '500'}}
              type={'secondary'}
              textColor={AppStylesV2.content_action}
              action={() => callNumber('80018000')}
            />
            <PageSpace
              {...getTestId('PageSpace.266f178a-8bd9-4620-a681-1b75527d0694')}
              size={10}
            />
            <ButtonV2
              {...getTestId('ButtonV2.45ba5715-da23-405e-abf4-4f28d48a6f9c')}
              label={t('OtherCountry.Button')}
              fontStyle={{fontWeight: '500'}}
              type={'secondary'}
              textColor={AppStylesV2.content_action}
              action={() => callNumber('+96680018000')}
            />
          </View>
        </View>
      </SliderModalV2>
      <Loader visible={loading} />
    </>
  );
};

export default Index;
