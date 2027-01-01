// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {
  FlatList,
  View,
  Modal,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import {AppStylesV2} from 'src/AppV2.style';
import {useTranslation} from 'react-i18next';
import TextV2 from 'src/components/TextV2';
import {Avatar} from 'src/components/Avatar';

import _ from 'lodash';
import {SquircleView} from 'react-native-figma-squircle';

import {useNavigation, useRoute} from '@react-navigation/core';
import {useDispatch} from 'react-redux';
import API from 'src/api';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {AppHeader} from 'src/components/AppHeaderV2';
import {EmptyView} from 'src/components/ListView/emptyView';
import PageContainer from 'src/components/PageContainer';
import {PageSpace} from 'src/components/PageSpace/pageSpace';
import {SearchInputV2} from 'src/components/SearchInputV2';
import {ProductCard} from 'src/components/foodPickupComponents/productCard';
import {SetToast} from 'urpay/redux/redux.actions';
import Icon from 'src/components/IconsV2';
import {PageDivider} from 'src/components/PageDivider';

type PropTypes = {
  orderDetails: any,
  onClose: () => void,
  onChangeBranch: (branch: any) => void,
};
export const OrderBranch = (props: PropTypes) => {
  const {t, i18n} = useTranslation();
  const [loading, setLoader] = React.useState(false);
  const [branches, setBranches] = React.useState(null);
  const dispatch = useDispatch();
  const timeoutVar = React.useRef();

  React.useEffect(() => {
    if (!props.orderDetails) {
      setLoader(true);
    } else {
      searchCall();
    }
  }, [props.orderDetails]);

  const close = () => {
    props?.onClose?.();
  };

  const searchCall = async (searchWord: string) => {
    if (timeoutVar !== null) {
      clearTimeout(timeoutVar.current);
    }

    timeoutVar.current = setTimeout(async () => {
      try {
        setLoader(true);
        let result = await API.API_Calls.NGO.getRestaurantList({
          // has_menus: 1,
          paginated: 1,
          // limit: pagination.current.pageSize,
          // page: pagination.current.currentPage,
          sort_by: 'distance',
          distance: 2000000,
          vendor_id: props.orderDetails?.vendorId?.toString(),
          lat: API.headerData?.lat?.toString(),
          lng: API.headerData?.long?.toString(),
          query: searchWord ? searchWord?.trim() : '',
        });

        if (result.withError === true) {
          dispatch(SetToast(API.getErrorMessage(result.errorCode), 'danger'));
        } else {
          setBranches(result.body);
        }

        setLoader(false);
      } catch (e) {
        console.log('error orderBranch:', e);
        setLoader(false);

        if (e?.header?.status) {
          dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
        } else {
          dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
        }
      }
    }, 500);
  };

  const onSelect = (branch) => {
    props.onChangeBranch(branch);
    props.onClose();
  };

  const renderItem = ({item, index}) => {
    return (
      <>
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.5d53ae3a-64f1-4fbf-85b0-89bbbd13142c.' + index
          )}
          onPress={onSelect.bind(this, item)}
          style={{flexDirection: 'row', flex: 1}}>
          <Icon
            {...getTestId('Icon.850c7119-9928-4a07-b098-6d111cdb9860.' + index)}
            name="BranchLocation"
            width={22}
            height={22}
          />
          <View
            {...getTestId('View.7edabaef-34a0-415b-b243-20af581fc7b0.' + index)}
            style={{marginLeft: 16}}>
            <TextV2
              {...getTestId(
                'TextV2.bf750339-8a9c-4593-a466-a2346f1e5a92.' + index
              )}
              color={AppStylesV2.content_heading}
              size={14}
              weight={400}
              numberOfLines={1}
              style={{marginBottom: 11, marginRight: 32}}>
              {i18n.language === 'ar' ? item?.street_ar : item?.street}
            </TextV2>
            <TextV2
              {...getTestId(
                'TextV2.a6536e7e-03e7-48c4-b38e-7e074ec13ab0.' + index
              )}
              color={AppStylesV2.content_paragraph}
              size={14}
              weight={400}>
              {item.isopen ? t('foodPickup.open') : t('foodPickup.closed')}{' '}
              {parseFloat(item.distance).toFixed(1)} {t('foodPickup.km')}
            </TextV2>
          </View>
        </TouchableOpacity>
        <PageDivider
          {...getTestId(
            'PageDivider.af0918c2-6ecf-4590-9dfc-16361559f980.' + index
          )}
          style={{marginVertical: 16}}
        />
      </>
    );
  };

  return (
    <Modal
      {...getTestId('Modal.6566a564-a0f9-4025-b610-c28706c53435')}
      visible={true}
      animationType={'slide'}
      transparent={true}>
      <SafeAreaView
        {...getTestId('SafeAreaView.f3cb10af-de6e-41df-9a3c-15ec309c30f6')}
        style={{
          minHeight: AppStylesV2.header_height,
          backgroundColor: 'rgba(28, 50, 82, 0.2)',
          flex: 1,
        }}
      />
      <View
        {...getTestId('View.736357e0-66d1-4ea3-97e0-a89d63d13122')}
        style={{
          width: '100%',
          backgroundColor: 'rgba(28, 50, 82, 0.2)',
          height: props.modalHeight,
          bottom: 0,
        }}>
        <SquircleView
          {...getTestId('SquircleView.71aed1e5-67bc-472e-b36b-0eb9ce26eb0b')}
          squircleParams={{
            cornerSmoothing: 1,
            topLeftCornerRadius: AppStylesV2.border_radius,
            topRightCornerRadius: AppStylesV2.border_radius,
            fillColor: AppStylesV2.background_default,
          }}
          style={{
            padding: 16,
            width: '100%',
            height: '100%',
          }}>
          <View
            {...getTestId('View.69154074-2b43-4c99-8fe2-334637c99895')}
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            <TextV2
              {...getTestId('TextV2.4d88ddd1-413d-400b-a1c2-1a76bafcbf33')}
              size={24}
              weight={510}
              color={AppStylesV2.content_heading}
              align={'center'}>
              {t('FoodPickup.BranchSearch.Title')}
            </TextV2>
            <Avatar
              color={AppStylesV2.primary}
              bgColor={AppStylesV2.background_light}
              size={40}
              name={'Cancel'}
              withSecure={false}
              type={'icon'}
              onPress={close}
              style={{alignSelf: 'flex-start'}}
            />
          </View>
          <TextV2
            {...getTestId('TextV2.a8270ece-deb7-47c4-b28a-61cf3b25868e')}
            size={14}
            weight={510}
            color={AppStylesV2.content_paragraph}
            style={{marginVertical: 32, textAlign: 'center'}}>
            {t('FoodPickup.BranchSearch.Description')}
          </TextV2>
          <SearchInputV2
            {...getTestId('SearchInputV2.2c08c09b-ed96-4d57-bb3a-e83b208cfb8e')}
            onChange={searchCall}
            placeholder={t('FoodPickup.BranchSearch.Placeholder')}
            withBorder={true}
          />
          <PageSpace
            {...getTestId('PageSpace.ba4cf7bb-88ca-4830-8aa1-9846d706a0c8')}
          />

          <View
            {...getTestId('View.55642b6f-2023-48c3-83d3-c579608c0924')}
            style={{backgroundColor: '#F9FAFC', flex: 1}}>
            <PageContainer
              {...getTestId(
                'PageContainer.e3e7d2e9-5f8e-4dac-9f90-9cfbc10d55c3'
              )}
              bgColor={'#F9FAFC'}
              withPadding={false}
              withScroll={true}
              withBottomPadding={true}>
              {loading === true ? (
                <View
                  {...getTestId('View.6dc7be46-71bc-4a27-86f7-a643660a3315')}
                  style={{alignItems: 'center', flex: 1}}>
                  <ActivityIndicator
                    {...getTestId(
                      'ActivityIndicator.dd176880-f52d-45a6-8447-a31dbef41193'
                    )}
                    size={'small'}
                  />
                </View>
              ) : (
                <>
                  <View
                    {...getTestId('View.1fa62652-2f5b-4f3c-8b42-1ba67b578635')}>
                    <FlatList
                      {...getTestId(
                        'FlatList.5362a314-101a-4ca0-a89b-c93e077b90e7'
                      )}
                      data={branches}
                      renderItem={renderItem}
                      contentContainerStyle={{
                        paddingBottom: 100,
                      }}
                      onEndReachedThreshold={0.1}
                      ListEmptyComponent={EmptyView}
                      keyExtractor={(item, index) => `${item.id}:${index}`}
                      scrollEnabled={false}
                    />
                  </View>
                </>
              )}
            </PageContainer>
          </View>
        </SquircleView>
      </View>
    </Modal>
  );
};

export default OrderBranch;
