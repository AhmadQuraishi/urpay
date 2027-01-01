//@flow

import getTestId from 'urpay/utils/getTestId';
import React, {useState} from 'react';
import {View} from 'react-native';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useDispatch} from 'react-redux';
import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {ListView} from '../../components/ListView';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from '../../routes/RoutesList';
import Text from '../../components/Text';
import Card from '../../components/Card';
import Icon from '../../components/Icons';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {Loader} from '../../components/Loader';
import {ListView_FlatListItemTransactional} from '../../components/listView.FlatListItemTransactional';
import {SelaDetails} from './selaDetails';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};
export const Sela = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const navigation = useNavigation();
  const [list, setList] = React.useState(null);
  const dispatch = useDispatch();
  const {t, i18n} = useTranslation();
  const [activitiesList, setActivitiesList] = useState([]);
  const [submitting, setSubmitting] = React.useState(true);
  const [submitting2, setSubmitting2] = React.useState(false);
  const [myData, setMyData] = React.useState([]);
  const pageDetails = React.useRef<{
    pageNumber: number,
    recordPerPage: number,
    numberOfRecords: null | number,
  }>({
    pageNumber: 0,
    recordPerPage: 10,
    numberOfRecords: null,
  });

  React.useEffect(() => {
    const {pageNumber} = pageDetails.current;
    dispatch(SetIsTabsShowing(true));
    getActivitiesList(pageNumber);
    const unsubscribe = navigation.addListener('focus', () => {
      getActivitiesList(pageNumber);
    });
    return unsubscribe;
  }, [navigation]);

  const getActivitiesList = async (pageNumber) => {
    try {
      const response = await API.API_Calls.Sela.getSelaQRList({
        limit: pageDetails.current.recordPerPage,
        offset: pageDetails.current.recordPerPage * pageNumber,
      });
      if (response.withError === true) {
        setSubmitting(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      if (response.count == 0) {
        setActivitiesList(null);
      } else {
        pageDetails.current = {
          ...pageDetails.current,
          //pageNumber: pageDetails.current.pageNumber + 1,
          numberOfRecords: response.count,
        };
        if (pageNumber === 0) {
          setActivitiesList(response.selaQRResourceList);
        } else {
          setActivitiesList([
            ...(activitiesList || []),
            ...response.selaQRResourceList,
          ]);
        }
      }
      setSubmitting(false);
    } catch (e) {
      setSubmitting(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const onLoadMore = async () => {
    return new Promise(async (resolve) => {
      const {numberOfRecords, pageNumber, recordPerPage} = pageDetails.current;
      if (pageNumber * recordPerPage >= numberOfRecords) {
        resolve();
      } else {
        const newPageNumber = pageNumber + 1;
        await getActivitiesList(newPageNumber);
        pageDetails.current = {
          ...pageDetails.current,
          pageNumber: newPageNumber,
        };
        resolve();
      }
    });
  };

  const onRefresh = async () => {
    return new Promise(async (resolve) => {
      //get list and start from page 0
      await getActivitiesList(0);
      pageDetails.current = {...pageDetails.current, pageNumber: 0};
      resolve();
    });
  };
  const itemRender = ({item, index}) => {
    return (
      <ListView_FlatListItemTransactional
        index={index}
        {...getTestId(
          'ListView_FlatListItemTransactional.4feeffb3-02cf-4c57-ac95-3105ea4885fc' +
            index
        )}
        id={item.selaQRGuid}
        iconType={'icon'}
        leftIcon={'RiyadhSeason'}
        iconSettings={{
          bg: '',
          withBorder: true,
        }}
        firstRow={{
          leftValue: item.selaQRAlias,
          rightValue: '',
        }}
        secRow={{
          leftValue: t('sela.riyadhSeason'),
          rightValue: '',
        }}
        transactionType={''}>
        <SelaDetails
          {...getTestId(
            'SelaDetails.75bc6c17-2da5-4704-adf1-f34c08b54d4b' + index
          )}
          selaQRGuid={item.selaQRGuid}
          getActivitiesList={getActivitiesList}
        />
      </ListView_FlatListItemTransactional>
    );
  };

  const goBack = () => {
    //navigation.goBack();
    navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
  };

  const navigateToAddCard = () => {
    navigation.navigate(PrivateRoutes.DASHBOARD.CAMERA_SCAN, {
      isLinkedActivity: true,
    });
  };

  const getContent = () => {
    if (activitiesList == null) {
      return (
        <View
          {...getTestId('View.b3d22505-fd58-4409-8f91-2d359db81900')}
          style={{
            flex: 1,
            flexDirection: 'column',
            alignContent: 'center',
            alignItems: 'center',
            marginTop: 30,
          }}>
          <Icon
            {...getTestId('Icon.d81cae50-560b-498b-8411-c9cb59960583')}
            name={'ActivityCard'}
            width={130}
            height={130}
            fill={AppStylesV2.content_paragraph}
          />
          <Text
            {...getTestId('Text.6b041f6a-9fd2-405d-97ad-170604db5c44')}
            size={18}
            color={AppStylesV2.content_paragraph}>
            {t('sela.addActivityCard')}
          </Text>
          <Text
            {...getTestId('Text.9a64fda1-6000-4422-b708-71f156e75f25')}
            style={{width: 200, textAlign: 'center'}}
            size={6}
            color={AppStylesV2.content_paragraph}>
            {t('sela.messages.linkCard')}
          </Text>
        </View>
      );
    } else if (activitiesList?.length == 0) {
      return (
        <ActivityIndicator
          {...getTestId(
            'ActivityIndicator.fc8ff083-8675-475c-96b4-198adeba5cc5'
          )}
        />
      );
    } else {
      return (
        <Card
          style={{
            marginHorizontal: AppStylesV2.page_padding,
            marginVertical: AppStylesV2.page_padding,
            paddingHorizontal: 0,
            paddingVertical: 0,
          }}>
          <ListView
            {...getTestId('ListView.ea969382-b301-472f-9f5d-3457576b77b7')}
            data={activitiesList}
            renderComponent={itemRender} //({item}) => SelaItemList(item)}
            isSectionList={false}
            onRefresh={onRefresh}
            onLoadMore={onLoadMore}
          />
        </Card>
      );
    }
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.d42bbd97-e12d-4148-a859-184fd0ce434f')}
      withPadding={false}
      withBottomPadding={false}>
      <AppHeader
        headerText={t('sela.activities')}
        rightIcon={[
          {
            icon: 'Plus',
            action: navigateToAddCard,
          },
        ]}
        leftIcon={{
          icon: 'Back',
          type: 'icon',
          action: goBack,
        }}
      />
      <PageContainer
        {...getTestId('PageContainer.7e121355-1551-4ab2-b77f-a7da9c2257e1')}
        withPadding={false}
        withBottomPadding={false}>
        {getContent()}
        {submitting && (
          <Loader
            {...getTestId('Loader.a806b822-d4ff-43df-82ab-7594f4133c73')}
            visible={true}
          />
        )}
      </PageContainer>
    </PageContainer>
  );
};
