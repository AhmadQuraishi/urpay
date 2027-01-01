//@flow

import getTestId from 'urpay/utils/getTestId';
import React, {useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {TouchableOpacity, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/core';

import moment from 'moment';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils';
import {PrivateRoutes as PRV_Routes} from 'src/routes/RoutesList';

import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {AmountCurrency} from 'src/components/AmountCurrency';
import {Avatar} from 'src/components/Avatar';
import ButtonV2 from 'src/components/ButtonV2';
import {CircleIconView} from 'src/components/CircleIconView';
import {Radio_Button} from 'src/components/InputFieldsV2/RadioButton/radioButton';
import {ListView} from 'src/components/ListView';
import {MultiStepFlowContext} from 'src/components/MultiStepFlow/multiStepFlow';
import {PageSpace} from 'src/components/PageSpace/pageSpace';
import Text from 'src/components/TextV2';
import EmptyComponent from 'src/features/helpCenter&Support/components/emptyComponent';
import {useTheme} from 'src/Theme/useTheme';
import IconsV2 from 'src/components/IconsV2';
import type {TransactionHistoryReqType} from 'src/api/transfers.types';

const CreateTransfer2 = (props) => {
  const {AppStylesV2} = useTheme();
  const dispatch = useDispatch();
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showTags, setShowTags] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [active, setActive] = React.useState('submitted');
  const [buttonLoading, setButtonLoading] = React.useState(false);
  const pageDetails = useRef({
    pageNumber: 0,
    recordPerPage: 10,
    numberOfRecords: null,
  });
  const currentBeneficiaryId = useRef(null);

  const userWallets = useSelector(getUserWallets);

  React.useEffect(() => {
    const {pageNumber} = pageDetails.current;
    callAPI(pageNumber, active).then();
  }, []);

  const callAPI = async (
    pageNumber = active === 'submitted' ? 0 : 1,
    activeType: string,
    beneficiaryId?: string | null
  ) => {
    try {
      if (activeType === 'submitted') {
        if (pageNumber === 0) {
          setIsLoading(true);
        }
        const data: Partial<TransactionHistoryReqType> = {
          walletNum: userWallets?.[0].id,
          offset: pageNumber * pageDetails.current.recordPerPage,
          limit: pageDetails.current.recordPerPage,
          sign: 'DEBIT',
          type: `${Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM}|${Util.Constants.TRANSACTION_REQUEST_TYPES.TRANSFAST_TRANSFER}`,
        };
        if (beneficiaryId) {
          data.targetBenificiaryId = beneficiaryId;
        }
        const response = await API.API_Calls.Transfers.transactionHistory(data);

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          setIsLoading(false);
        } else {
          //update number of records
          pageDetails.current = {
            ...pageDetails.current,
            numberOfRecords: response.body.transactionsCount,
          };

          if (pageNumber === 0) {
            setData([...(response.body.transactions || [])]);
          } else {
            setData((prevData) => [
              ...prevData,
              ...(response.body.transactions || []),
            ]);
          }
          setShowTags(true);
          setIsLoading(false);
        }
      } else {
        if (pageNumber === 1) {
          setIsLoading(true);
        }
        const response = await API.API_Calls.Cards.getCardPendingAuth({
          vpan: props.cardId,
          walletNumber:
            multiStepContext?.member?.wallets[0]?.walletNumber ??
            userWallets?.[0].id,
          limit: pageDetails.current.recordPerPage,
          offset: pageNumber,
          currency: 'SAR',
        });

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          setIsLoading(false);
        } else {
          //update number of records
          pageDetails.current = {
            ...pageDetails.current,
            numberOfRecords: response.body.transactionsCount,
          };
          if (response.body.transactions !== null) {
            if (pageNumber === 1) {
              setData([...(response.body.transactions || [])]);
            } else {
              setData((prevData) => [
                ...prevData,
                ...(response.body.transactions || []),
              ]);
            }
            setShowTags(true);
          } else {
            setData([]);
          }
          setIsLoading(false);
        }
      }
    } catch (e) {
      if (e?.errorCode === 'E430063') {
        setData([]);
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
      setIsLoading(false);
    }
  };

  const renderItem = React.useCallback(
    ({item, index}) => {
      let showData;
      showData = Util.Functions.GetTransactionListData(item);
      const isDebitTxn = showData.type === 'DEBIT';
      const amountColor = isDebitTxn
        ? AppStylesV2.content_negative
        : AppStylesV2.content_positive;
      return (
        <TouchableOpacity
          index={index}
          {...getTestId(
            'TouchableOpacity.b2db827e-a9e6-497c-ad9a-ae1221734a35' + index
          )}
          onPress={() =>
            setSelectedId({
              ...showData,
              transactionReferenceId: item?.transactionReferenceId,
            })
          }
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            borderBottomWidth: 0,
          }}>
          {/* radio*/}
          <View {...getTestId('View.b10d1fc0-9fa8-489e-b784-ba2eee738b6f')}>
            <Radio_Button
              {...getTestId(
                'Radio_Button.b5302ef7-dff9-48fe-9e2b-b7c2bd71cf3e'
              )}
              onPress={() =>
                setSelectedId({
                  ...showData,
                  transactionReferenceId: item?.transactionReferenceId,
                })
              }
              isSelected={selectedId?.id === showData?.id}
            />
          </View>
          {/* Circle Icon*/}
          <View
            {...getTestId('View.e42cca12-e4fe-4c5c-a9d9-679a268684eb')}
            style={{marginLeft: 10}}>
            {showData?.logoType === 'text' && (
              <Avatar
                type={'text'}
                size={40}
                name={showData?.title}
                bgColor={showData?.icon.bg}
                color={showData?.icon?.color}
              />
            )}
            {showData?.logoType === 'icon' && (
              <CircleIconView
                {...getTestId(
                  'CircleIconView.95e44e6a-ae22-4aba-a905-4c8510c36a68'
                )}
                type={'icon'}
                withBorder={props?.iconSettings?.withBorder}
                icon={{
                  name: showData?.icon?.icon,
                  color: showData?.icon?.color,
                  size: 0.5,
                }}
                size={40}
                bg={showData?.icon.bg}
              />
            )}
            {showData?.logoType === 'img' && (
              <Avatar
                type={'img'}
                name={showData?.icon?.icon}
                withSecure={true}
              />
            )}
          </View>
          <View
            {...getTestId('View.37057bd6-87e6-470e-8f9b-996e650c1c12')}
            style={{
              flex: 1,
              flexDirection: 'row',
              borderBottomWidth: 0.6,
              borderColor: 'lightgray',
              height: 70,
              alignItems: 'center',
            }}>
            <View
              {...getTestId('View.4be54b48-1909-4520-8d6d-c73579dd6dec')}
              style={{marginLeft: 10, paddingBottom: 5}}>
              <Text
                {...getTestId('Text.7bcb5c1e-2ad6-4929-9ea7-82f021392716')}
                size={16}
                numberOfLines={1}
                style={{width: 170}}>
                {showData?.title}
              </Text>
              <Text
                {...getTestId('Text.41cb5dd4-5565-4319-b68d-3c8948b45571')}
                size={14}
                color={AppStylesV2.content_paragraph}
                style={{marginTop: 5}}>
                {moment(showData.transactionDateAndTime).format('DD.MM.YYYY')}
              </Text>
            </View>
            <View
              {...getTestId('View.58e9dfcf-cc7e-447e-8cb8-398a5f24ad7e')}
              style={{
                flex: 1,
                alignItems: 'flex-end',
                justifyContent: 'center',
              }}>
              <AmountCurrency
                index={index}
                amount={showData.amount}
                amountSize={18}
                amountColor={amountColor}
                currencyColor={amountColor}
                currency={t('general.sar')}
                currencySize={14}
                currencyStyle={{marginBottom: 2}}
              />
            </View>
          </View>
        </TouchableOpacity>
      );
    },
    [selectedId]
  );

  const onLoadMore = async () => {
    return new Promise(async (resolve) => {
      const {numberOfRecords, pageNumber, recordPerPage} = pageDetails.current;

      // If no data, don't load more
      if (!data.length) {
        resolve();
        return;
      }

      // If numberOfRecords is not set yet or is -1, don't load more
      if (numberOfRecords === null || numberOfRecords === -1) {
        resolve();
        return;
      }

      // Check if we've already loaded all records
      const currentlyLoadedRecords = (pageNumber + 1) * recordPerPage;
      if (currentlyLoadedRecords >= numberOfRecords) {
        resolve();
        return;
      }

      // Load next page
      pageDetails.current = {
        ...pageDetails.current,
        pageNumber: pageDetails.current.pageNumber + 1,
      };

      // Pass the currentBeneficiaryId to maintain filter during pagination
      await callAPI(
        pageDetails.current.pageNumber,
        active,
        currentBeneficiaryId.current
      );
      resolve();
    });
  };

  const handleBeneficiarySelect = async (beneficiary) => {
    setSelectedId(null);
    pageDetails.current = {
      pageNumber: 0,
      recordPerPage: 10,
      numberOfRecords: null,
    };
    setData([]);
    // Store the beneficiary ID in ref (or null if clearing filter)
    currentBeneficiaryId.current = beneficiary?.beneficiaryId || null;
    await callAPI(
      pageDetails.current.pageNumber,
      active,
      beneficiary?.beneficiaryId || null
    );
  };

  const handleOpenFilter = () => {
    navigation.navigate(
      PRV_Routes.HELP_AND_SUPPORT.INTERNATIONAL_BENEFICIARY_FILTER,
      {
        onBeneficiarySelect: handleBeneficiarySelect,
        selectedId: selectedId,
      }
    );
  };

  // handle next
  const handleNext = async () => {
    setButtonLoading(true);
    try {
      const response = await API.API_Calls.MoneyGram.getMoneygramDetails({
        txnRefNum: selectedId.transactionReferenceId,
        walletNum: userWallets?.[0].id,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      if (
        response.body.walletTransactionInfo.transactionRequestType ===
        'H2H_ACCOUNT_DEPOSIT'
      ) {
        multiStepContext.setContextState({
          step: multiStepContext.state.step + 1,
          transactionData: selectedId,
          flow: 'H2H',
          deliveryOption: 'H2H_ACCOUNT_DEPOSIT', // MG: 'BANK_DEPOSIT'
          transactionStatus: undefined,
        });
      } else if (
        response.body.walletTransactionInfo.transactionRequestType ===
        'H2H_CASH'
      ) {
        multiStepContext.setContextState({
          step: multiStepContext.state.step + 1,
          transactionData: selectedId,
          flow: 'H2H',
          deliveryOption: 'H2H_CASH', // MG: 'WALL_CALL'
          transactionStatus: undefined,
        });
      } else if (
        response.body.walletTransactionInfo.transactionRequestType ===
        'H2H_WALLET_TRANSFER'
      ) {
        multiStepContext.setContextState({
          step: multiStepContext.state.step + 1,
          transactionData: selectedId,
          flow: 'H2H',
          deliveryOption: 'H2H_WALLET_TRANSFER',
          transactionStatus: undefined,
        });
      } else {
        multiStepContext.setContextState({
          step: multiStepContext.state.step + 1,
          transactionData: selectedId,
          flow: 'MONEY_GRAM',
          deliveryOption:
            response?.body.moneygramTransactionInfo.deliveryOption,
          transactionStatus:
            response?.body?.moneygramTransactionInfo?.transactionStatus,
        });
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    } finally {
      setButtonLoading(false);
    }
  };
  return (
    <View
      {...getTestId('View.f96f9abc-1956-4081-b095-3b2a8ca103f8')}
      style={{
        height: '100%',
        backgroundColor: AppStylesV2.background_default,
        paddingBottom: 29,
      }}>
      <View
        {...getTestId('View.2b8e4f7e-ab38-471b-b5d2-af5d6f096cde')}
        style={{
          padding: 10,
          paddingHorizontal: AppStylesV2.page_padding,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <Text
          {...getTestId('Text.00f1154f-ce1e-4f68-96c8-d20412464d69')}
          weight={'regular'}
          color={AppStylesV2.content_heading}
          size={24}>
          {t('Help.Transactions.Section')}
        </Text>

        <TouchableOpacity
          onPress={handleOpenFilter}
          style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
          <Text
            {...getTestId('Text.00f1154f-ce1e-4f68-96c8-d20412464d69')}
            weight="regular"
            color={AppStylesV2.content_accent}
            size={14}>
            {t('Filter.Button')}
          </Text>
          <IconsV2
            name="Filter"
            width={18}
            height={18}
            fill={AppStylesV2.background_action}
          />
        </TouchableOpacity>
      </View>
      <PageSpace
        {...getTestId('PageSpace.8505d8fa-2d30-4a34-a62b-6c9280e28bcd')}
      />
      <View
        {...getTestId('View.775f3866-01e3-4a7c-afcd-e4f331d513ea')}
        style={{
          flex: 1,
          paddingHorizontal: 5,
        }}>
        {isLoading ? (
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.adb0c442-7352-44d4-8b4f-ecccd1fb9958'
            )}
          />
        ) : (
          <ListView
            {...getTestId('ListView.5b03ddbe-5201-47d2-a67a-381eee3ec442')}
            data={data}
            renderComponent={renderItem}
            keyExtractor={(item) => item?.id}
            isSectionList={false}
            listStyle={{
              backgroundColor: AppStylesV2.background_default,
              borderWidth: 0,
            }}
            onLoadMore={onLoadMore}
            selectedId={selectedId?.id}
            withFooter={false}
            isNoLineSeperater={true}
            onRefresh={() => Promise.resolve()}
            EmptyComponent={
              <EmptyComponent
                {...getTestId(
                  'EmptyComponent.3fa8a3d7-822b-4e46-ad29-05caa29b52f4'
                )}
                title={t('Help.NotFound.Title')}
                description={t('Help.NotFound.Description')}
                iconName={'arrowSwap'}
                style={{marginTop: 200}}
              />
            }
            disableInlineRender={true}
          />
        )}
      </View>

      <View
        {...getTestId('View.cdebef07-8772-4f62-ba68-912985f46b5c')}
        style={{
          width: '100%',
          backgroundColor: AppStylesV2.background_default,
          padding: AppStylesV2.page_padding,
          paddingBottom: 0,
        }}>
        <ButtonV2
          {...getTestId('ButtonV2.a19a98b3-fa33-4ebd-b2e6-f7f74d5a8fea')}
          label={t('General.Next')}
          type={'primary'}
          action={handleNext}
          loading={buttonLoading}
          disabled={!selectedId || buttonLoading}
        />
      </View>
    </View>
  );
};

export default CreateTransfer2;
