//@flow

import getTestId from 'urpay/utils/getTestId';
import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/core';

import moment from 'moment';
import API from 'urpay/api';
import { SetToast } from 'urpay/redux/redux.actions';
import { getUserWallets } from 'urpay/redux/redux.selectors';
import { Util } from 'urpay/utils';

import { ActivityIndicator } from 'src/components/ActivityIndicator';
import { AmountCurrency } from 'src/components/AmountCurrency';
import { Avatar } from 'src/components/Avatar';
import ButtonV2 from 'src/components/ButtonV2';
import { CircleIconView } from 'src/components/CircleIconView';
import { Radio_Button } from 'src/components/InputFieldsV2/RadioButton/radioButton';
import { ListView } from 'src/components/ListView';
import { MultiStepFlowContext } from 'src/components/MultiStepFlow/multiStepFlow';
import { PageSpace } from 'src/components/PageSpace/pageSpace';
import Text from 'src/components/TextV2';
import EmptyComponent from 'src/features/helpCenter&Support/components/emptyComponent';
import { useTheme } from 'src/Theme/useTheme';
import IconsV2 from 'src/components/IconsV2';
import { PrivateRoutes as PRV_Routes } from 'src/routes/RoutesList';
import type { TransactionHistoryReqType } from 'src/api/transfers.types';

const TicketListCreate = (props) => {
  const { AppStylesV2 } = useTheme();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const { t } = useTranslation();
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showTags, setShowTags] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [active, setActive] = React.useState('submitted');
  const currentBeneficiaryId = useRef(null);

  const pageDetails = useRef({
    pageNumber: 0,
    recordPerPage: 10,
    numberOfRecords: null,
  });

  const userWallets = useSelector(getUserWallets);
  React.useEffect(() => {
    const { pageNumber } = pageDetails.current;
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
          type: `${Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_BANK}|${Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE}`,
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
    ({ item, index }) => {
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
            'TouchableOpacity.624a99a7-e36e-417a-b3cc-efa43e28b3fc' + index
          )}
          onPress={() => {
            setSelectedId(showData);
          }}
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottomWidth: 0,
          }}>
          <View
            {...getTestId('View.624a99a7-e36e-417a-b3cc-efa43e28b3fd' + index)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}>
            {/* radio*/}
            <View
              {...getTestId(
                'View.0208fc0a-1114-4e2f-93cf-50f0faa23e09' + index
              )}>
              <Radio_Button
                color={AppStylesV2.content_action}
                {...getTestId(
                  'Radio_Button.86ef0be2-938c-4d28-abc7-16f68c4108af' + index
                )}
                onPress={() => {
                  setSelectedId(showData);
                }}
                isSelected={selectedId?.id === showData?.id}
              />
            </View>
            {/* Circle Icon*/}
            <View
              {...getTestId(
                'View.a255a205-b227-4712-b989-f7bb65bb8e4f' + index
              )}
              style={{ marginLeft: 10 }}>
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
                    'CircleIconView.05741014-d278-498a-919b-c2990c929f13' +
                    index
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
              {...getTestId(
                'View.334a5072-6162-440a-9e78-76b2f996c3be' + index
              )}
              style={{
                flexDirection: 'row',
                borderBottomWidth: 0.6,
                borderColor: 'lightgray',
                height: 70,
                alignItems: 'center',
              }}>
              <View
                {...getTestId(
                  'View.50e28af7-be8a-4d3a-8d59-466dbaa8b8b9' + index
                )}
                style={{ marginLeft: 10, paddingBottom: 5 }}>
                <Text
                  {...getTestId(
                    'Text.315d88ea-f2e1-4438-ab95-88afd19d07d7' + index
                  )}
                  size={16}
                  numberOfLines={1}
                  style={{ width: 170 }}>
                  {showData?.title}
                </Text>
                <Text
                  {...getTestId(
                    'Text.53af9ffa-3b01-45ec-99be-0040c22aabf8' + index
                  )}
                  size={14}
                  color={AppStylesV2.content_paragraph}
                  style={{ marginTop: 5 }}>
                  {moment(showData.transactionDateAndTime).format('DD.MM.YYYY')}
                </Text>
              </View>
            </View>
          </View>
          <AmountCurrency
            index={index}
            amount={showData.amount}
            amountSize={18}
            amountColor={amountColor}
            currencyColor={amountColor}
            currency={t('general.sar')}
            currencySize={14}
            currencyStyle={{ marginBottom: 2 }}
          />
        </TouchableOpacity>
      );
    },
    [selectedId]
  );

  const onLoadMore = async () => {
    return new Promise(async (resolve) => {
      const { numberOfRecords, pageNumber, recordPerPage } = pageDetails.current;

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

  const handleNext = () => {
    multiStepContext.setContextState({
      step: multiStepContext.state.step + 1,
      transactionData: selectedId,
      flow: 'transactions',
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
    // Store the beneficiary ID in ref
    currentBeneficiaryId.current = beneficiary.beneficiaryId;
    await callAPI(
      pageDetails.current.pageNumber,
      active,
      beneficiary.beneficiaryId
    );
  };

  const handleOpenFilter = () => {
    navigation.navigate(PRV_Routes.HELP_AND_SUPPORT.BENEFICIARY_FILTER, {
      onBeneficiarySelect: handleBeneficiarySelect,
      selectedId,
    });
  };

  return (
    <View
      {...getTestId('View.bd9577c5-910b-43a9-a323-876a29d2d182')}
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
          style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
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
        {...getTestId('View.05cf6f14-91e8-41e4-940b-6d99269935b9')}
        style={{
          flex: 1,
          paddingHorizontal: 5,
        }}>
        {isLoading ? (
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.448cbf7e-cad7-4dfc-91fa-207aec6829f4'
            )}
          />
        ) : (
          <ListView
            {...getTestId('ListView.af01c077-479b-4a3a-b5ed-52fabc72bb08')}
            disableInlineRender={true}
            data={data}
            renderComponent={renderItem}
            keyExtractor={(item) => item?.id}
            isSectionList={false}
            listStyle={{
              backgroundColor: AppStylesV2.background_default,
              borderWidth: 0,
            }}
            onLoadMore={onLoadMore}
            withFooter={false}
            isNoLineSeperater={true}
            onRefresh={() => Promise.resolve()}
            EmptyComponent={
              <EmptyComponent
                {...getTestId(
                  'EmptyComponent.33f08826-2eb8-4891-9b88-94471c26b455'
                )}
                title={t('Help.NotFound.Title')}
                description={t('Help.NotFound.Description')}
                iconName={'arrowSwap'}
                style={{ marginTop: 200 }}
              />
            }
          />
        )}
      </View>

      <View
        {...getTestId('View.040a474e-b733-4598-81fe-b5c1e2d5949f')}
        style={{
          width: '100%',
          backgroundColor: AppStylesV2.background_default,
          padding: AppStylesV2.page_padding,
          paddingBottom: 0,
        }}>
        <ButtonV2
          {...getTestId('ButtonV2.187cbd28-72f4-4fd4-962c-96f47561f7a2')}
          label={t('Next.Button')}
          type={'primary'}
          action={handleNext}
          disabled={!selectedId}
        />
      </View>
    </View>
  );
};

export default TicketListCreate;
