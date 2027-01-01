// @flow

import getTestId from 'urpay/utils/getTestId';
import React, {useCallback, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Image, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import {useFocusEffect} from '@react-navigation/native';
import _ from 'lodash';

import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';
import {SendMoneyToInternationalBeneficiaryItem} from './sendMoneyToInternationalBeneficiaryItem';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {ListView} from '../../components/ListView';
import {ModalRoutes, PrivateRoutes} from '../../routes/RoutesList';
import {NationalAddressCompletionAlert} from '../../components/NationalAddressCompletionAlert/nationalAddressCompletionAlert';
import {SearchInput} from '../../components/SearchInput/searchInput';
import Card from '../../components/Card';
import Icon from '../../components/Icons';
import Text from '../../components/Text';
import {Action_Buttons} from '../../components/CardsSlider/actionButtons';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {Addresses_Create_Google} from '../addressesCreateGoogle';
import SendMoneyToInternationalBeneficiaryMissingFields from './sendMoneyToInternationalBeneficiaryMissingFields';
import {Dashboard_HeaderText} from '../dashboard/headerText';
import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import TextV2 from '../../components/TextV2';
import ButtonV2 from '../../components/ButtonV2';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast, SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {getUserIsAddressFilled} from 'urpay/redux/redux.selectors';
import Images from 'src/components/images';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};

export const SendMoneyToInternationalBeneficiary = (
  props: Props
): React.Node => {
  const {AppStylesV2} = useTheme();
  const [data, setData] = useState({});
  const [beneficiaries, setBeneficiaries] = React.useState({
    list: null,
    searchList: null,
  });
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const recordPerCall = React.useRef(20).current;

  const isAddressFilled = useSelector(getUserIsAddressFilled);

  const [addressMap, setAddressMap] = React.useState(false);
  const missingInfoRef = React.useRef();
  const [transactionData, setTransactionData] = React.useState();

  const rewardsInfoModal = React.useRef();
  const {width, height} = Util.Functions.GetDeviceDimensions();
  useFocusEffect(
    React.useCallback(() => {
      //navigation.navigate('MGSpinTheWheel',transactionData)
      dispatch(SetIsTabsShowing(false));
      getBeneficiariesList().then();
    }, [])
  );

  const goBack = () => {
    navigation.goBack();
  };

  const openRewardsInfoModal = async (resultData) => {
    if (resultData.transferOption !== 'MoneyGram') {
      return;
    }
    setTransactionData(resultData);
    setTimeout(() => {
      rewardsInfoModal.current.open('top');
    }, 1000);
  };

  const getBeneficiariesList = useCallback(async (pageNumber: number = 0) => {
    const response = await API.API_Calls.Beneficiaries.getBeneficiaries({
      limit: recordPerCall,
      offset: 0,
      type: 'INTERNATIONAL',
    });

    if (response.withError === true) {
      dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      return;
    }

    //get total pages
    const totalPages = response.body.count / recordPerCall;
    const beneficiaryData = {};
    const beneficiaryKeys = [];
    response.body.beneficiariesList.forEach((ben) => {
      beneficiaryKeys.push(ben.beneficiaryId);
      beneficiaryData[ben.beneficiaryId] = {
        ...ben,
        filterDataStr: `${ben?.accountHolderName ?? ''}!@|#${
          ben?.nickName ?? ''
        }`,
      };
    });
    const allPagesCalls = [];
    if (totalPages > 1) {
      for (let x = 1; x < totalPages; x++) {
        allPagesCalls.push(
          API.API_Calls.Beneficiaries.getBeneficiaries({
            limit: recordPerCall,
            offset: x * recordPerCall,
            type: 'INTERNATIONAL',
          })
        );
      }
      const responses = await Promise.all(allPagesCalls);
      responses.forEach((res) => {
        res.body.beneficiariesList.forEach((ben) => {
          beneficiaryKeys.push(ben.beneficiaryId);
          beneficiaryData[ben.beneficiaryId] = {
            ...ben,
            filterDataStr: `${ben?.accountHolderName ?? ''}!@|#${
              ben?.nickName ?? ''
            }`,
          };
        });
      });
    }
    setData(beneficiaryData);
    setBeneficiaries((prev) => ({...prev, list: beneficiaryKeys}));
  }, []);

  const onRefresh = useCallback(async () => {
    return new Promise(async (resolve) => {
      setBeneficiaries({list: null, searchList: null});
      await getBeneficiariesList(0);
      resolve();
    });
  }, [getBeneficiariesList, setBeneficiaries]);

  const onLoadMore = () => {
    return Promise.resolve();
  };

  const onSearch = React.useCallback(
    (search: string) => {
      if (!search) {
        setBeneficiaries((prev) => ({
          ...prev,
          searchList: null,
        }));
      } else {
        const searchResult = _.filter(data, (x) =>
          x.filterDataStr.toLowerCase().includes(search.toLowerCase().trim())
        ).map((b) => b.beneficiaryId);
        setBeneficiaries((prev) => ({
          ...prev,
          searchList: searchResult,
        }));
      }
    },
    [data]
  );

  const completeNationalAddress = () => {
    setAddressMap(true);
  };

  const renderItem = React.useCallback(
    ({item, index}) => {
      const itemData = data[item];
      if (!itemData) {
        return null;
      }
      return (
        <SendMoneyToInternationalBeneficiaryItem
          index={index}
          {...getTestId(
            'SendMoneyToInternationalBeneficiaryItem.ad6dff40-454a-4502-a280-47f0324694eb' +
              index
          )}
          isURPay={false}
          name={itemData.accountHolderName}
          id={itemData.beneficiaryId}
          countryCode={itemData.countryCode}
          isDisabled={itemData.status === 'BLOCKED'}
          status={itemData.status}
          refreshBeneficiaries={onRefresh}
          openRewards={openRewardsInfoModal}
        />
      );
    },
    [onRefresh, data]
  );

  const goToInternationalTrans = () => {
    navigation.navigate(PrivateRoutes.DASHBOARD.AllTransactionList, {
      transactionType: Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM,
    });
  };

  const openPriceEstimatorModal = () => {
    navigation.navigate(ModalRoutes.REMITTANCE.PRICE_ESTIMATOR);
  };

  const navigateToCreate = useCallback(() => {
    navigation.navigate(
      ModalRoutes.REMITTANCE.CREATE_INTERNATIONAL_BENEFICIARY
    );
  }, [navigation]);

  const HeaderRender = useCallback(() => {
    return (
      <Dashboard_HeaderText
        {...getTestId(
          'Dashboard_HeaderText.8cbe9b21-4912-41fd-b52b-c2233e18ff2e'
        )}
        title={t('sendMoney.beneficiariesList')}
        seeAllAction={navigateToCreate}
        iconName={'AddCircle'}
        iconText={t('beneficiaries.createBeneficiary')}
      />
    );
  }, [navigateToCreate]);

  const renderEmptyComponent = () => {
    return (
      <Card
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Icon
          {...getTestId('Icon.ce787728-71cd-4331-8764-c4f1c0398d61')}
          name={'Group'}
          width={200}
          height={200}
          fill={AppStylesV2.secondary_yellow}
        />
        <Text
          {...getTestId('Text.e9c5cf60-a4f6-4300-ac1e-b5f86eb2e366')}
          size={6}
          style={{textAlign: 'center'}}
          color={AppStylesV2.content_paragraph}>
          {t('beneficiaries.messages.26')}
        </Text>
      </Card>
    );
  };

  const playGame = async () => {
    if (transactionData) {
      rewardsInfoModal.current.close();
      navigation.navigate('MGSpinTheWheel', transactionData);
    }
  };

  return (
    <>
      <PageContainer
        {...getTestId('PageContainer.a25c721b-2fda-4908-832d-5bd5b09afc56')}
        withPadding={false}
        withScroll={false}
        withBottomPadding={false}>
        <AppHeader
          icon={'ContactsWhite'}
          showHeaderTextAsTitle={true}
          headerText={t('beneficiaries.internationalTransfer')}
          withCurve={true}
          leftIcon={{
            icon: 'Back',
            action: goBack,
          }}
        />
        {isAddressFilled === false ? (
          <NationalAddressCompletionAlert
            {...getTestId(
              'NationalAddressCompletionAlert.fee1e475-ab37-4f5a-9df2-1d926c05684c'
            )}
            complete={completeNationalAddress}
          />
        ) : (
          <>
            <PageSpace
              {...getTestId('PageSpace.d96ccb42-a5ab-4628-96d9-ceb58c79fe9d')}
              isHorizontal={false}
            />
            <View
              {...getTestId('View.c5784212-3d7a-4dc7-83e5-aad26fb6e5b4')}
              style={{
                flexDirection: 'row',
                marginHorizontal: AppStylesV2.page_padding,
              }}>
              <Action_Buttons
                {...getTestId(
                  'Action_Buttons.a75e5c27-5ffa-4040-8b34-798aee63a717'
                )}
                onPress={goToInternationalTrans}
                iconName={'Transfer'}
                iconSize={35}
                text1={t('beneficiaries.myTransfer')}
                withRightPadding={true}
              />
              <PageSpace
                {...getTestId('PageSpace.d43a9831-cca5-4391-8b23-c70771d39c91')}
                isHorizontal={true}
              />
              <Action_Buttons
                {...getTestId(
                  'Action_Buttons.6455add0-7550-4bcf-87d3-fe833594a7a1'
                )}
                onPress={openPriceEstimatorModal}
                iconName={'Calculator'}
                text1={t('beneficiaries.price')}
                text2={t('beneficiaries.estimator')}
                withRightPadding={true}
              />
            </View>
            {beneficiaries.list === null ? (
              <View {...getTestId('View.c80efb5b-e233-46d4-a752-b43d736f2039')}>
                <PageSpace
                  {...getTestId(
                    'PageSpace.d4515f1c-9ef9-44f7-8059-d720e69aefd2'
                  )}
                />
                <PageSpace
                  {...getTestId(
                    'PageSpace.175fffca-9f83-4592-92cb-7d89042e0358'
                  )}
                />
                <ActivityIndicator
                  {...getTestId(
                    'ActivityIndicator.6989bf5c-3457-4e11-9f0d-23d5df5fc1bc'
                  )}
                  size={'small'}
                />
              </View>
            ) : (
              <>
                <SearchInput
                  onChange={onSearch}
                  withBorder={false}
                  placeholder={t('moneyGram.searchBy')}
                  style={{margin: AppStylesV2.page_padding, height: 60}}
                />
                <PageContainer
                  {...getTestId(
                    'PageContainer.cf72f0fb-c340-4223-9c03-56a415a7cfbc'
                  )}
                  withScroll={false}
                  withPadding={true}
                  withBottomPadding={true}>
                  <ListView
                    {...getTestId(
                      'ListView.83e22cce-9cfe-4e94-83a1-7d77064ce11c'
                    )}
                    data={
                      beneficiaries.searchList === null
                        ? beneficiaries.list
                        : beneficiaries.searchList
                    }
                    keyExtractor={(item) => item}
                    onRefresh={onRefresh}
                    onLoadMore={onLoadMore}
                    headerProps={{onSearch: onSearch, onRefresh: onRefresh}}
                    renderComponent={renderItem}
                    renderHeader={HeaderRender}
                    ListEmptyComponent={renderEmptyComponent}
                  />
                </PageContainer>
              </>
            )}
          </>
        )}
      </PageContainer>
      <Addresses_Create_Google
        {...getTestId(
          'Addresses_Create_Google.24e287a1-196f-4d05-b818-d396a238cfcb'
        )}
        close={() => setAddressMap(false)}
        isOpen={addressMap}
        refresh={onRefresh}
      />
      <SendMoneyToInternationalBeneficiaryMissingFields
        {...getTestId(
          'SendMoneyToInternationalBeneficiaryMissingFields.1af4ce5f-c39e-48bf-bf95-50a7e1f4172b'
        )}
        ref={missingInfoRef}
        refreshBeneficiaries={onRefresh}
        initialStep={0}
      />
      <SliderModalV2
        {...getTestId('SliderModalV2.2f57c38a-874c-42db-9690-ff104f9b0ee5')}
        ref={rewardsInfoModal}
        bgColor={AppStylesV2.background_light}
        withPaddingBottom={false}
        maxHeight={height - 220}>
        <View
          {...getTestId('View.2379d636-89f5-47b9-82cc-77617101437c')}
          style={{
            paddingHorizontal: AppStylesV2.page_padding,
            alignItems: 'center',
            justifyContent: 'space-between',
            minHeight: 500,
          }}>
          <TextV2
            {...getTestId('TextV2.7ad1f252-0234-4685-95dc-27d2fa94b4fe')}
            color={AppStylesV2.content_heading}
            size={'24'}>
            {t('InteGame.Game.Title')}
          </TextV2>
          <Images
            {...getTestId('Images.cdcefbff-b2f4-4831-9ab4-7ba0873ffa3b')}
            name={'mgRewardsplayNowModalImg'}
            width={width - 30}
            height={250}
            resizeMethod={'resize'}
            resizeMode={'contain'}
          />
          <View {...getTestId('View.ce96a241-67c6-4e54-903f-bc8709cfc6b0')}>
            <TextV2
              {...getTestId('TextV2.5f92d840-d772-484d-b3e6-9fcc91cad142')}
              color={AppStylesV2.content_paragraph}
              size={'16'}
              weight={'light'}
              align={'center'}>
              {t('InteGame.Game.Discreption')}
            </TextV2>
          </View>
          <View
            {...getTestId('View.448477bf-dbe4-46e1-87a9-ab32cce9a3e6')}
            style={{width: '100%'}}>
            <ButtonV2
              {...getTestId('ButtonV2.3751234d-b6bf-4afc-b14b-b621a15a905c')}
              label={t('PlayNow.Button')}
              type={'primary'}
              action={playGame}
            />
            <PageSpace
              {...getTestId('PageSpace.bb1f6798-3e6f-4c9d-91ba-9bf82913bf1c')}
              size={8}
            />
            <ButtonV2
              {...getTestId('ButtonV2.da23dc32-cd3a-4afd-8443-90db4cf3b23d')}
              label={t('NoThanks.Button')}
              type={'secondary'}
              action={() => rewardsInfoModal.current.close()}
            />
          </View>
        </View>
      </SliderModalV2>
    </>
  );
};
