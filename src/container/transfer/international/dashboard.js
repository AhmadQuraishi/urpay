// @flow
import getTestId from 'urpay/utils/getTestId';
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import API from '../../../api';
import { useDispatch, useSelector } from 'react-redux';
import { useIsFocused, useNavigation } from '@react-navigation/core';
import { FlatList, Platform, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../../../components/AppHeaderV2';
import PageContainer from '../../../components/PageContainer';
import { SearchInputV2 } from '../../../components/SearchInputV2';
import { ActivityIndicator } from '../../../components/ActivityIndicator';
import Button from '../../../components/ButtonV2';
import ButtonV2 from '../../../components/ButtonV2';
import { Util } from 'urpay/utils';
import Text from '../../../components/TextV2';
import { PrivateRoutes as PRV_Routes } from '../../../routes/RoutesList';
import { useTranslation } from 'react-i18next';
import Card from '../../../components/Card';
import { SliderModalV2 } from '../../../components/SliderModalV2/sliderModalV2';
import { ActivateAlertModal } from './activateBeneficiary/activateAlertModal';
import { EmptyView } from '../../../components/emptyView';
import { SetIsTabsShowing, SetToast } from 'urpay/redux/redux.actions';
import { UpdateMiddleNameModal } from './UpdateMiddlaNameModal/updateMiddleNameModal';
import { AmlockAlertModal } from '../amlock/amlockAlertModal';
import DeleteBeneficiary from '../amlock/deleteBeneficiary';
import _ from 'lodash';
import BeneficiaryItem from 'src/container/transfer/component/BeneficiaryItem';
import {
  isMtoSupported,
  useCheckMissingDetails,
} from 'src/container/transfer/international/transfer/hooks';
import { IFSCRequiredModal } from './IFSCRequiredModal/ifscRequiredModal';
import CountryNotAvailable from 'src/container/transfer/component/CountryNotAvailable';
import ServiceNotAvailable from 'src/container/transfer/component/ServiceNotAvailable';
import SanctionCheckFailed from 'src/container/transfer/component/SanctionCheckFailed';
import {Tabs} from 'src/components/TabsV2/tabs';
import {getUserTierCode} from 'src/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {getBankIdFromBeneficiaryDetails} from 'src/container/transfer/international/transfer/utils';
import useIVRAttemptEligibility from 'src/container/beneficiaryManagement/hooks/useIVRAttemptEligibility';
import {BENEFICIARY_LIST_TYPE} from 'src/components/IVRRemittance/constants';

const recordPerCall = 100;

const InternationalTransferDashboard = () => {
  const tierCode = useSelector(getUserTierCode);
  const isVisitor = tierCode === Util.Constants.TIER_CODES.VISITOR;

  const { AppStylesV2 } = useTheme();
  const styles = useStyle(style);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { t } = useTranslation();
  const modalRef = useRef();
  const [isRefreshing, setIsRefreshing] = React.useState(false);
  const [loading, setLoading] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState('');
  const TAGS = useRef([t('BenfList.Tab1'), t('BenfList.Tab2')]);
  const [selectedTab, setSelectedTab] = useState(isVisitor ? 1 : 0);
  const [priceEstimated, setPriceEstimated] = useState();
  const [beneficiaries, setBeneficiaries] = useState({
    listIds: [],
    data: {},
  });
  const countryNotAvailableRef = useRef();
  const serviceNotAvailableRef = useRef();
  const sanctionCheckFailedRef = useRef();
  const [errorCode, setErrorCode] = useState();
  const [selectedBeneficiary, setSelectedBeneficiary] = useState({});

  const updateMiddleNameRef = React.useRef();
  const amlockRef = useRef();
  const deleteModalRef = useRef();
  const ifscRequiredModalRef = useRef();
  const {checkIVRAttemptEligibility} = useIVRAttemptEligibility();

  const isFocused = useIsFocused();
  useEffect(() => {
    if (isFocused) {
      (async function () {
        dispatch(SetIsTabsShowing(false));
        await getBeneficiariesList(priceEstimated);
      })();
    }
  }, [isFocused]);

  const getBeneficiariesList = useCallback(
    async (options, invalidateCache = false) => {
      setLoading(true);
      try {
        const request = Object.assign(
          {
            limit: recordPerCall,
            offset: 0,
            type: 'INTERNATIONAL',
            invalidateCache,
          },
          options
            ? {
                countryCodeList: [options.country],
                deliveryOptionList: [options.deliveryOption],
                receiverCurrencyList: [options.currency],
                mto:
                  options.deliveryOption ===
                  Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT
                    .BANK_DEPOSIT
                    ? options.selectedMTO.MTOName
                    : undefined,
              }
            : {}
        );
        const response = await API.API_Calls.Beneficiaries.getBeneficiaries(
          request
        );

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
          beneficiaryData[ben.beneficiaryId] = ben;
        });
        const allPagesCalls = [];
        if (totalPages > 1) {
          for (let x = 1; x < totalPages; x++) {
            allPagesCalls.push(
              API.API_Calls.Beneficiaries.getBeneficiaries({
                ...request,
                offset: x * recordPerCall,
              })
            );
          }
          const responses = await Promise.all(allPagesCalls);
          responses.forEach((res) => {
            res.body.beneficiariesList.forEach((ben) => {
              beneficiaryKeys.push(ben.beneficiaryId);
              beneficiaryData[ben.beneficiaryId] = ben;
            });
          });
        }

        setBeneficiaries({
          listIds: beneficiaryKeys,
          data: beneficiaryData,
        });
      } finally {
        setLoading(false);
      }
    },
    [dispatch]
  );

  const onSearch = React.useCallback(_.debounce(setSearchKeyword, 50), []);

  const filteredBeneficiaries = useMemo(() => {
    return beneficiaries.listIds.filter((lid) => {
      const ben = beneficiaries.data[lid];

      const isSelf = ben?.relationship === 'MYSELF';
      const isSelfSelected = selectedTab === 1;
      const shouldFilter = isSelfSelected ? isSelf : !isSelf;

      return (
        shouldFilter &&
        (ben?.accountHolderName
          ?.toLowerCase()
          ?.includes(searchKeyword.toLowerCase().trim()) ||
          ben?.nickName
            ?.toLowerCase()
            ?.includes(searchKeyword.toLowerCase().trim()))
      );
    });
  }, [beneficiaries, searchKeyword, selectedTab]);

  /*useEffect(() => {
    setLoading(false);
  }, [filteredBeneficiaries]);*/
  const checkMissingDetails = useCheckMissingDetails();

  const onRefresh = useCallback(async () => {
    return new Promise(async (resolve) => {
      setIsRefreshing(true);
      // setBeneficiaries({listIds: [], data: {}});
      await getBeneficiariesList(priceEstimated, true);
      setIsRefreshing(false);
      resolve();
    });
  }, [getBeneficiariesList, priceEstimated]);

  const contactSelectionHandler = async (beneficiaryItem) => {
    if (Boolean(beneficiaryItem.isDisabled) === true) {
      modalRef.current.open();
      return;
    }
    setSelectedBeneficiary(beneficiaryItem);

    const checkCountryBlock = (e) => {
      setErrorCode(e?.errorCode);
      if (e.errorCode === API.CONSTANTS.ERRORS.COUNTRY_NOT_AVAILABLE) {
        countryNotAvailableRef.current.open();
      } else if (
        [
          API.CONSTANTS.ERRORS.SERVICE_NOT_AVAILABLE_1,
          API.CONSTANTS.ERRORS.SERVICE_NOT_AVAILABLE_2,
        ].includes(e.errorCode)
      ) {
        serviceNotAvailableRef.current.open();
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    };

    const navigateToTransferScreen = async function (id) {
      try {
        setLoading(true);
        let beneficiaryDetails =
          await API.API_Calls.Beneficiaries.getBeneficiaryDetails({
            beneficiaryId: id,
          });
        const benSanctionedStatus =
          await API.API_Calls.Beneficiaries.getBenSanctionedStatus({
            beneficiaryId: id,
          });
        if (benSanctionedStatus.body.isSanction === true) {
          sanctionCheckFailedRef.current.open();
          return;
        } else {
          beneficiaryDetails = {
            ...beneficiaryDetails,
            body: {
              ...beneficiaryDetails.body,
              isSanctioned: benSanctionedStatus.body.isSanction,
              sanctionToken: benSanctionedStatus.body.sanctionToken,
            },
          };
        }

        const response = await API.API_Calls.Beneficiaries.getSupportedMTOs({
          countryCode: beneficiaryItem.countryCode,
          currency: beneficiaryItem.receiverCurrency,
          deliveryOption: beneficiaryItem.deliveryOption,
          journeyType: Util.Constants.TRANSFER_JOURNEY.TRANSFER,
          bankCode: getBankIdFromBeneficiaryDetails(beneficiaryDetails.body),
        });
        if (response.withError === true) {
          checkCountryBlock(response);
          return;
        }

        if (response.body.mtos?.length > 0) {
          if (
            beneficiaryItem.updatesNeeded === 'RECEIVERBANKIDENTIFIER' &&
            beneficiaryItem.countryCode === 'IND'
          ) {
            ifscRequiredModalRef.current?.open(beneficiaryItem);
          } else if (
            (beneficiaryItem.countryCode === 'EGY' ||
              beneficiaryItem.countryCode === 'YEM') &&
            !beneficiaryItem.fatherName
          ) {
            updateMiddleNameRef.current?.open(beneficiaryItem);
          } else {
            navigation.navigate(PRV_Routes.REMITTANCE.INTERNATIONAL_TRANSFER, {
              beneficiaryId: id,
              beneficiaryDetails: beneficiaryDetails.body,
              refreshBeneficiaries: onRefresh,
              mtos: response.body,
              ...(priceEstimated
                ? {
                    reTransferDetails: {
                      amount: Number(priceEstimated.amount),
                      MTO: priceEstimated.selectedMTO.MTOName,
                      deliveryOption: priceEstimated.deliveryOption,
                      exchangeRate: priceEstimated.selectedMTO.exchangeRate,
                      convertedAmount: priceEstimated.includeFees
                        ? priceEstimated.selectedMTO.foreignAmountIncludeFees
                        : priceEstimated.selectedMTO.foreignAmount,
                    },
                    selectedMTO: priceEstimated.selectedMTO,
                    includeFees: priceEstimated.includeFees,
                    fromSAR: priceEstimated.fromSAR,
                    initialStep: 2,
                  }
                : {}),
            });
          }
        } else {
          serviceNotAvailableRef.current.open();
        }
      } catch (e) {
        checkCountryBlock(e);
      } finally {
        setLoading(false);
      }
    };

    if (priceEstimated?.selectedMTO?.MTOName) {
      try {
        setLoading(true);
        let beneficiaryDetails =
          await API.API_Calls.Beneficiaries.getBeneficiaryDetails({
            beneficiaryId: beneficiaryItem.beneficiaryId,
          });
        const benSanctionedStatus =
          await API.API_Calls.Beneficiaries.getBenSanctionedStatus({
            beneficiaryId: beneficiaryItem.beneficiaryId,
          });
        if (benSanctionedStatus.body.isSanction === true) {
          setLoading(false);
          sanctionCheckFailedRef.current.open();
          return;
        } else {
          beneficiaryDetails = {
            ...beneficiaryDetails,
            body: {
              ...beneficiaryDetails.body,
              isSanctioned: benSanctionedStatus.body.isSanction,
              sanctionToken: benSanctionedStatus.body.sanctionToken,
            },
          };
        }
        if (
          !beneficiaryItem.moneyTransferOperators?.includes(
            priceEstimated.selectedMTO.MTOName
          )
        ) {
          if (
            isMtoSupported(
              priceEstimated.selectedMTO.MTOName,
              beneficiaryDetails.body
            )
          ) {
            await checkMissingDetails(
              beneficiaryDetails.body,
              priceEstimated.selectedMTO.MTOName,
              navigateToTransferScreen
            );
          }
        } else {
          if (
            await checkMissingDetails(
              beneficiaryDetails.body,
              priceEstimated.selectedMTO.MTOName,
              navigateToTransferScreen
            )
          ) {
            await navigateToTransferScreen(beneficiaryItem.beneficiaryId);
          }
        }
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      } finally {
        setLoading(false);
      }
    } else {
      await navigateToTransferScreen(beneficiaryItem.beneficiaryId);
    }
  };

  const transferToNewBeneficiary = () => {
    navigation.navigate(
      PRV_Routes.REMITTANCE.CREATE_INTERNATIONAL_BENEFICIARY,
      {
        refreshBeneficiaries: onRefresh,
      }
    );
  };

  const openPriceEstimatorModal = () => {
    navigation.navigate(PRV_Routes.REMITTANCE.PRICE_ESTIMATOR, {
      onTransferNow: setPriceEstimated,
    });
  };

  const navigateToTransfers = () => {
    navigation.navigate(PRV_Routes.REMITTANCE.ALL_TRANSFERS, {
      internationalTransfers: true,
      // transactionType: Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM,
    });
  };

  const onActivateBeneficiary = useCallback(
    async (contactItem) => {
      const eligibility = await checkIVRAttemptEligibility({
        beneficiaryId: contactItem?.beneficiaryId,
        beneficiaryType: BENEFICIARY_LIST_TYPE.INTERNATIONAL,
        beneficiaryDetails: contactItem,
      });
      if (!eligibility?.requestId) {
        return;
      }

      navigation.navigate(PRV_Routes.REMITTANCE.ACTIVATE_BENEFICIARY, {
        beneficiaryId: contactItem.beneficiaryId,
        refreshBeneficiaries: onRefresh,
        ivrRequestId: eligibility.requestId,
      });
    },
    [navigation, onRefresh, checkIVRAttemptEligibility]
  );

  const viewDetailsHandler = (contactItem) => {
    if (contactItem.status === 'PENDING') {
      navigation.navigate(
        PRV_Routes.REMITTANCE.EDIT_INTERNATIONAL_BENEFICIARY,
        {
          beneficiaryDetails: contactItem,
          isDisabled: true,
          refreshBeneficiaries: onRefresh,
          IVRCallback: () => onActivateBeneficiary(contactItem),
        }
      );
    } else if (contactItem.status === 'MOREINFONEEDED') {
      amlockRef.current?.open(contactItem.beneficiaryId);
    } else if (
      contactItem.updatesNeeded === 'RECEIVERBANKIDENTIFIER' &&
      contactItem.countryCode === 'IND'
    ) {
      ifscRequiredModalRef.current?.open(contactItem);
    } else if (contactItem.status === 'BLOCKED') {
      deleteModalRef.current?.open(contactItem.beneficiaryId);
    } else if (
      (contactItem.countryCode === 'EGY' ||
        contactItem.countryCode === 'YEM') &&
      !contactItem.fatherName
    ) {
      updateMiddleNameRef.current?.open(contactItem);
    } else {
      navigation.navigate(
        PRV_Routes.REMITTANCE.INTERNATIONAL_BENEFICIARY_DETAILS,
        {
          beneficiaryId: contactItem.beneficiaryId,
          refreshBeneficiaries: onRefresh,
        }
      );
    }
  };

  const closeModal = () => {
    modalRef.current.close();
  };

  const renderContactListItem = useCallback(
    ({ item, index }) => {
      const contactItem = beneficiaries.data[item];
      if (!contactItem) {
        return null;
      }
      return (
        <BeneficiaryItem
          {...getTestId(
            'BeneficiaryItem.aadb62bb-8292-4850-91fa-3f8949f39ccf.' + index
          )}
          contactItem={contactItem}
          index={index}
          contactSelectionHandler={contactSelectionHandler}
          viewDetailsHandler={viewDetailsHandler}
          onActivateBeneficiary={onActivateBeneficiary}
          refreshBeneficiaries={onRefresh}
          openAlertModal={(id) => amlockRef.current?.open(id)}
        />
      );
    },
    [beneficiaries.data, onActivateBeneficiary]
  );

  const renderEmptyView = () => {
    return (
      <View
        {...getTestId('View.aabd3743-c17e-45ba-a4b5-4e48228d6934')}
        style={{ marginTop: 50 }}
      >
        <EmptyView
          {...getTestId('EmptyView.535d8e2c-5df1-4833-abe3-b67b4509e7a0')}
          icon={{
            name: 'peopleCircle',
            iconSize: 46,
            fill: AppStylesV2.border_dark,
            styles: {
              backgroundColor: AppStylesV2.skeleton_secondary,
              width: 120,
              height: 120,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 60,
            },
          }}
          title={t('IntTransfer.EmptyBen2.Title')}
          description={t('IntTransfer.EmptyBen2.Description')}
          containerStyle={{ flex: 1, padding: 30 }}
        />
      </View>
    );
  };

  return (
    <>
      <SafeAreaView
        {...getTestId('SafeAreaView.896a9c6c-6691-4824-bfd2-451e31545b12')}
        style={{
          height: '100%',
          backgroundColor: AppStylesV2.background_default,
        }}
      >
        <AppHeader disableSafeArea 
          bgColor={AppStylesV2.background_default}
          statusBarStyle={'dark-content'}
          headerText={t('InterTransfer.Header')}
          leftIcon={{
            icon: 'ArrowLeft',
            action: navigation.goBack,
          }}
        />
        <PageContainer
          {...getTestId('PageContainer.e3eb52e2-f4b5-49a7-b1e2-f97cce97bca3')}
          style={{
            paddingBottom: Platform.select({
              ios: 48,
              android: 60,
            }),
          }}
          bgColor={AppStylesV2.background_default}
          withBottomPadding={false}
        >
          <View
            {...getTestId('View.3b263d0d-3d03-413c-b3e3-783538f38bcf')}
            style={{ flexDirection: 'row', marginTop: 16, gap: 8 }}
          >
            <ButtonV2
              {...getTestId('ButtonV2.3b263d0d-3d03-413c-b3e3-783538f38bcd')}
              label={t('CheckPrices.Button')}
              type={'secondary'}
              size={'large'}
              iconSize={22}
              icon={'price-estimator'}
              action={openPriceEstimatorModal}
              containerStyle={{ flex: 1, height: 82 }}
              style={{ height: 82, padding: 15 }}
              fontStyle={{ marginTop: 8, fontSize: 14 }}
              iconContainerStyle={{ flexDirection: 'column' }}
              iconFill={AppStylesV2.content_action}
            />
            <ButtonV2
              {...getTestId('ButtonV2.3b263d0d-3d03-413c-b3e3-783538f38bce')}
              label={t('InTransfer.MyTransfer1.Header')}
              type={'secondary'}
              size={'large'}
              icon={'receipt-new'}
              iconFill={AppStylesV2.content_action}
              action={navigateToTransfers}
              fontStyle={{ marginTop: 6, fontSize: 14 }}
              containerStyle={{ flex: 1, height: 82 }}
              style={{ height: 82 }}
              iconContainerStyle={{ flexDirection: 'column' }}
            />
          </View>
          <SearchInputV2
            {...getTestId('SearchInputV2.a6b7b560-42d2-4c0c-82cb-d5abe1adcfd4')}
            onChange={onSearch}
            placeholder={t('Contacts.Placeholder')}
            style={styles.searchBox}
          />
          <View
            {...getTestId('View.c94bc2a0-445a-4ead-a9df-fee01a113c0c')}
            style={{
              flex: 1,
              borderRadius: 10,
              marginBottom: 16,
            }}
          >
            {loading ? (
              <View
                {...getTestId('View.4a8a3e54-d0a4-4a31-bbbc-7b69da065dd8')}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ActivityIndicator
                  {...getTestId(
                    'ActivityIndicator.0d4c257e-7eff-4859-ab47-f319f41f37e7'
                  )}
                  size={'small'}
                />
              </View>
            ) : (
              <FlatList
                {...getTestId('FlatList.0206ab9d-f77f-44f7-95b0-78cc22dec5e8')}
                data={filteredBeneficiaries}
                keyExtractor={(item, index) => item}
                refreshing={isRefreshing}
                onRefresh={onRefresh}
                renderItem={renderContactListItem}
                ItemSeparatorComponent={() => (
                  <View
                    {...getTestId('View.6b28fbcc-a7ac-4976-be0e-26c35933286b')}
                    style={{
                      height: 8,
                      marginStart: 42 + 16,
                      borderTopWidth: 1,
                      borderTopColor: AppStylesV2.background_gray_10,
                    }}
                  />
                )}
                ListHeaderComponent={
                  <Tabs
                    {...getTestId('Tabs.229480e7-2258-47cf-b107-b9745bbfa7f3')}
                    onPress={isVisitor ? _.noop : setSelectedTab}
                    items={TAGS.current.map((item, index) => ({
                      text: item,
                      disabled: isVisitor && index === 0,
                    }))}
                    activeTab={selectedTab}
                    style={{ paddingTop: 16, paddingBottom: 8, width: '100%' }}
                    activeTabStyle={{
                      backgroundColor: AppStylesV2.border_action,
                    }}
                    inActiveTabStyle={{
                      backgroundColor: AppStylesV2.button_inverted,
                    }}
                    activeTextStyle={{
                      color: AppStylesV2.content_inverted,
                    }}
                    inActiveTextStyle={{
                      color: AppStylesV2.content_tabBar,
                    }}
                  />
                }
                estimatedItemSize={500}
                ListEmptyComponent={renderEmptyView}
              />
            )}
          </View>
        </PageContainer>
        <View
          {...getTestId('View.2cf39676-d89c-4a9f-89ca-84e32d662a1c')}
          style={{
            width: '100%',
            alignItems: 'center',
            flex: 0,
            backgroundColor: 'transparent',
            position: 'absolute',
            bottom: Platform.select({
              ios: 24,
              android: 0,
            }),
            paddingHorizontal: 16,
            paddingVertical: 10,
          }}
        >
          <Button
            label={t('AddBeneficiary.Button')}
            action={transferToNewBeneficiary}
            containerStyle={{ width: '100%' }}
          />
        </View>
      </SafeAreaView>
      <SliderModalV2
        {...getTestId('SliderModalV2.eecf2d6e-7c13-4e42-9094-43c05925aa65')}
        ref={modalRef}
        snapPoint={240}
        maxHeight={300}
      >
        <Card style={{ marginHorizontal: 10, paddingVertical: 30 }}>
          <Text
            {...getTestId('Text.3421edc3-772a-4a5f-95d5-e7cd74de57a6')}
            weight={'regular'}
            size={10}
            align={'center'}
            style={{ marginBottom: 30 }}
          >
            {t('beneficiaries.messages.20')}
          </Text>
          <Button label={t('general.close')} action={closeModal} />
        </Card>
      </SliderModalV2>
      <CountryNotAvailable
        country={Util.Functions.getCountryNameFromCode(
          selectedBeneficiary?.countryCode
        )}
        ref={countryNotAvailableRef}
      />
      <ServiceNotAvailable
        errorCode={errorCode}
        deliveryOption={`${
          selectedBeneficiary?.deliveryOption ||
          selectedBeneficiary?.moneyGram?.deliveryOption ||
          selectedBeneficiary.hostToHost?.deliveryOption
        }`}
        currency={selectedBeneficiary?.receiverCurrency}
        country={Util.Functions.getCountryNameFromCode(
          selectedBeneficiary?.countryCode
        )}
        ref={serviceNotAvailableRef}
      />
      <SanctionCheckFailed ref={sanctionCheckFailedRef} />
      <IFSCRequiredModal
        ref={ifscRequiredModalRef}
        refreshBeneficiaries={onRefresh}
      />
      <DeleteBeneficiary
        {...getTestId(
          'DeleteBeneficiary.fda561dc-b,2ec-4fca-b1a4-c537357efde8.'
        )}
        ref={deleteModalRef}
        onSuccess={onRefresh}
      />
      <AmlockAlertModal
        {...getTestId('AmlockAlertModal.fda561dc-b2ec-4fca-b1a4-c537357efde7.')}
        ref={amlockRef}
        refreshBeneficiaries={onRefresh}
      />
      <UpdateMiddleNameModal
        {...getTestId(
          'UpdateMiddleNameModal.fda561dc-b2ec-4fca-b1a4-c537357efde6.'
        )}
        ref={updateMiddleNameRef}
        refreshBeneficiaries={onRefresh}
      />
    </>
  );
};

export default InternationalTransferDashboard;

const style = (AppStylesV2) =>
  StyleSheet.create({
    searchBox: {
      marginTop: 16,
      shadowColor: AppStylesV2.background_dark_5,
      shadowOffset: { width: -2, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 3,
    },
  });
