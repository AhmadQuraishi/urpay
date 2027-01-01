import React, {FC, useCallback, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {TouchableOpacity, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import getTestId from 'urpay/utils/getTestId';

import moment from 'moment';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils';

import type {TransactionHistoryReqType} from 'src/api/transfers.types';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {AmountCurrency} from 'src/components/AmountCurrency';
import {Avatar} from 'src/components/Avatar';
import ButtonV2 from 'src/components/ButtonV2';
import {CircleIconView} from 'src/components/CircleIconView';
import IconsV2 from 'src/components/IconsV2';
import {Radio_Button} from 'src/components/InputFieldsV2/RadioButton/radioButton';
import {ListView} from 'src/components/ListView';
import {MultiStepFlowContext} from 'src/components/MultiStepFlow/multiStepFlow';
import {PageSpace} from 'src/components/PageSpace/pageSpace';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import Text from 'src/components/TextV2';
import EmptyComponent from 'src/features/helpCenter&Support/components/emptyComponent';
import {useTheme} from 'src/Theme/useTheme';
import CustomDatePicker from 'src/components/InputFieldsV2/customDatePicker';
import {DatePickerMode} from 'src/components/flexiblePicker/utils/enum';
import type {IFlexablePickerOnClick} from 'src/components/flexiblePicker/utils/interface';

// Constants
const INITIAL_PAGE_NUMBER = 0;
const RECORDS_PER_PAGE = 10;
const DATE_FORMAT = 'DD.MM.YYYY';
const AVATAR_SIZE = 40;
const AMOUNT_SIZE = 18;
const CURRENCY_SIZE = 14;

// Type definitions
interface IconSettings {
  withBorder?: boolean;
}

interface CardTicketTransactionProps {
  cardId: string;
  iconSettings?: IconSettings;
}

interface PageDetailsType {
  pageNumber: number;
  recordPerPage: number;
  numberOfRecords: number | null;
}

interface TransactionIcon {
  bg: string;
  color?: string;
  icon?: string;
}

interface TransactionData {
  id: string;
  title: string;
  amount: number;
  type: 'DEBIT' | 'CREDIT';
  transactionDateAndTime: string;
  logoType: 'text' | 'icon' | 'img';
  icon: TransactionIcon;
}

interface RenderItemProps {
  item: TransactionData;
  index: number;
}

interface APIError {
  errorCode?: string;
  withError?: boolean;
}

const CardTicketTransaction: FC<CardTicketTransactionProps> = (props) => {
  const {AppStylesV2} = useTheme();
  const dispatch = useDispatch();
  const datePickerRef = useRef<any>();
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const {t} = useTranslation();
  const [data, setData] = useState<TransactionData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [selectedId, setSelectedId] = useState<TransactionData | null>(null);
  const [dateRange, setDateRange] = useState<{
    startDate?: string;
    endDate?: string;
  }>({});
  const userWallets = useSelector(getUserWallets);

  const pageDetails = useRef<PageDetailsType>({
    pageNumber: INITIAL_PAGE_NUMBER,
    recordPerPage: RECORDS_PER_PAGE,
    numberOfRecords: null,
  });

  // Initialize data on component mount
  React.useEffect(() => {
    const initializeData = async () => {
      const walletId = userWallets?.[0]?.id;
      const cardProductName =
        multiStepContext?.state?.cardDetails?.cardType?.cardProductName;

      if (walletId && cardProductName) {
        await callAPI(INITIAL_PAGE_NUMBER, {});
      }
    };
    initializeData();
  }, [
    multiStepContext?.state?.cardDetails?.cardType?.cardProductName,
    userWallets,
  ]);

  const callAPI = useCallback(
    async (
      pageNumber: number = 0,
      customDateRange?: {startDate?: string; endDate?: string}
    ): Promise<void> => {
      if (pageNumber === 0) {
        setIsLoading(true);
      }

      try {
        const walletId = userWallets?.[0]?.id;
        const cardProductName =
          multiStepContext?.state?.cardDetails?.cardType?.cardProductName;

        if (!walletId) {
          setIsLoading(false);
          return;
        }

        if (!cardProductName) {
          setIsLoading(false);
          return;
        }

        const requestData: Partial<TransactionHistoryReqType> = {
          walletNum: walletId,
          offset: pageNumber * pageDetails.current.recordPerPage,
          limit: pageDetails.current.recordPerPage,
          cardProduct: cardProductName,
          transactionCategory:
            Util.Constants.TRANSACTION_CATEGORIES.PAYMENTS_PURCHASE,
        };

        const effectiveDateRange = customDateRange || dateRange;

        if (effectiveDateRange.startDate) {
          requestData.dateFrom = effectiveDateRange.startDate;
        }

        if (effectiveDateRange.endDate || effectiveDateRange.startDate) {
          requestData.dateTo =
            effectiveDateRange.endDate || effectiveDateRange.startDate;
        }

        const response =
          await API.API_Calls.Transfers.transactionHistory(requestData);

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }

        // Update number of records
        pageDetails.current = {
          ...pageDetails.current,
          numberOfRecords: response.body?.transactionsCount ?? null,
        };

        const transactions = response.body?.transactions || [];

        if (pageNumber === 0) {
          setData(transactions);
        } else {
          setData((prevData) => [...prevData, ...transactions]);
        }
      } catch (e) {
        const error = e as APIError;
        dispatch(
          SetToast(API.getErrorMessage(error.errorCode, error), 'danger')
        );
      } finally {
        setIsLoading(false);
      }
    },
    [dispatch, multiStepContext, userWallets]
  );

  const renderTransactionLogo = useCallback(
    (showData: TransactionData, index: number) => {
      const {logoType, icon, title} = showData;

      switch (logoType) {
        case 'text':
          return (
            <Avatar
              type="text"
              size={AVATAR_SIZE}
              name={title}
              bgColor={icon.bg}
              color={icon.color}
            />
          );
        case 'icon':
          return (
            <CircleIconView
              {...getTestId(
                `CircleIconView.05741014-d278-498a-919b-c2990c929f13${index}`
              )}
              type="icon"
              withBorder={props?.iconSettings?.withBorder}
              icon={{
                name: icon.icon,
                color: icon.color,
                size: 0.5,
              }}
              size={AVATAR_SIZE}
              bg={icon.bg}
            />
          );
        case 'img':
          return <Avatar type="img" name={icon.icon} withSecure={true} />;
        default:
          return null;
      }
    },
    [props?.iconSettings?.withBorder]
  );

  const renderItem = useCallback(
    ({item, index}: RenderItemProps) => {
      const showData = Util.Functions.GetTransactionListData(item);
      const isDebitTxn = showData.type === 'DEBIT';
      const amountColor = isDebitTxn
        ? AppStylesV2.content_negative
        : AppStylesV2.content_positive;
      const isSelected = selectedId?.id === showData?.id;

      const handleSelectTransaction = () => setSelectedId(showData);

      return (
        <TouchableOpacity
          {...getTestId(
            `TouchableOpacity.624a99a7-e36e-417a-b3cc-efa43e28b3fc${index}`
          )}
          onPress={handleSelectTransaction}
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottomWidth: 0,
          }}>
          <View
            {...getTestId(`View.624a99a7-e36e-417a-b3cc-efa43e28b3fd${index}`)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}>
            {/* Radio Button */}
            <View
              {...getTestId(
                `View.0208fc0a-1114-4e2f-93cf-50f0faa23e09${index}`
              )}>
              <Radio_Button
                color={AppStylesV2.content_action}
                {...getTestId(
                  `Radio_Button.86ef0be2-938c-4d28-abc7-16f68c4108af${index}`
                )}
                onPress={handleSelectTransaction}
                isSelected={isSelected}
              />
            </View>

            {/* Transaction Logo */}
            <View
              {...getTestId(
                `View.a255a205-b227-4712-b989-f7bb65bb8e4f${index}`
              )}
              style={{marginLeft: 10}}>
              {renderTransactionLogo(showData, index)}
            </View>

            {/* Transaction Details */}
            <View
              {...getTestId(
                `View.334a5072-6162-440a-9e78-76b2f996c3be${index}`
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
                  `View.50e28af7-be8a-4d3a-8d59-466dbaa8b8b9${index}`
                )}
                style={{marginLeft: 10, paddingBottom: 5}}>
                <Text
                  {...getTestId(
                    `Text.315d88ea-f2e1-4438-ab95-88afd19d07d7${index}`
                  )}
                  size={16}
                  numberOfLines={1}
                  style={{width: 170}}>
                  {showData?.title}
                </Text>
                <Text
                  {...getTestId(
                    `Text.53af9ffa-3b01-45ec-99be-0040c22aabf8${index}`
                  )}
                  size={14}
                  color={AppStylesV2.content_paragraph}
                  style={{marginTop: 5}}>
                  {moment(showData.transactionDateAndTime).format(DATE_FORMAT)}
                </Text>
              </View>
            </View>
          </View>

          {/* Amount */}
          <AmountCurrency
            index={index}
            amount={showData.amount}
            amountSize={AMOUNT_SIZE}
            amountColor={amountColor}
            currencyColor={amountColor}
            currency={t('general.sar')}
            currencySize={CURRENCY_SIZE}
            currencyStyle={{marginBottom: 2}}
          />
        </TouchableOpacity>
      );
    },
    [selectedId, AppStylesV2, renderTransactionLogo]
  );

  const onLoadMore = useCallback(async (): Promise<void> => {
    const {numberOfRecords, pageNumber, recordPerPage} = pageDetails.current;

    // If no data, don't load more
    if (!data.length) {
      return;
    }

    // If numberOfRecords is not set yet or is -1, don't load more
    if (numberOfRecords === null || numberOfRecords === -1) {
      return;
    }

    // Check if we've already loaded all records
    const currentlyLoadedRecords = (pageNumber + 1) * recordPerPage;
    if (currentlyLoadedRecords >= numberOfRecords) {
      return;
    }

    // Load next page
    const nextPageNumber = pageNumber + 1;
    pageDetails.current.pageNumber = nextPageNumber;

    await callAPI(nextPageNumber, dateRange);
  }, [callAPI, data.length, dateRange]);

  const handleNext = useCallback((): void => {
    if (!selectedId) {
      dispatch(SetToast(t('general.selectItem'), 'warning'));
      return;
    }
    multiStepContext?.setContextState?.({
      step: multiStepContext?.state?.step + 1,
      transactionData: selectedId,
      flow: 'transactions',
    });
  }, [selectedId, dispatch, multiStepContext, t]);
  const onDateChange = useCallback(
    async (param: Parameters<IFlexablePickerOnClick>[0]) => {
      const startDate =
        param?.startDateFormatted || param?.startDate?.toISOString();
      const endDate =
        param?.endDateFormatted || param?.endDate?.toISOString() || startDate;

      const newDateRange = {startDate, endDate};
      setDateRange(newDateRange);
      setSelectedId(null); // Reset selection when filter changes

      // Reset pagination and refetch
      pageDetails.current = {
        pageNumber: INITIAL_PAGE_NUMBER,
        recordPerPage: RECORDS_PER_PAGE,
        numberOfRecords: null,
      };
      setData([]);
      await callAPI(INITIAL_PAGE_NUMBER, newDateRange);
    },
    [callAPI]
  );

  const clearDateSelection = useCallback(async () => {
    setIsLoading(true);
    setDateRange({});
    setSelectedId(null);
    datePickerRef.current?.reset?.();

    pageDetails.current = {
      pageNumber: INITIAL_PAGE_NUMBER,
      recordPerPage: RECORDS_PER_PAGE,
      numberOfRecords: null,
    };
    setData([]);
    await callAPI(INITIAL_PAGE_NUMBER, {});
  }, [callAPI]);

  return (
    <View
      {...getTestId('View.bd9577c5-910b-43a9-a323-876a29d2d182')}
      style={{
        height: '100%',
        backgroundColor: AppStylesV2.background_default,
        paddingBottom: 29,
        paddingHorizontal: AppStylesV2.page_padding,
      }}>
      <View
        {...getTestId('View.2b8e4f7e-ab38-471b-b5d2-af5d6f096cde')}
        style={{
          paddingVertical: 10,
          //   paddingHorizontal: AppStylesV2.page_padding,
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
      </View>
      <View
        style={{
          width: '100%',
          justifyContent: 'center',
        }}>
        <CustomDatePicker
          ref={datePickerRef}
          withRange
          mode={DatePickerMode.DAY_MONTH_YEAR}
          isHijri={false}
          label={t('SechedPayment.PaymntF.Label2')}
          icon="calendar-new"
          iconFill={AppStylesV2.content_paragraph}
          onChange={onDateChange}
        />
        {/* </View> */}
      </View>
      <View style={{paddingVertical: AppStylesV2.page_padding}}>
        {(dateRange.startDate || dateRange.endDate) && (
          <ButtonV2
            label={` ${dateRange.startDate && dateRange.startDate}${
              dateRange.endDate && dateRange.endDate !== dateRange.startDate
                ? ` - ${dateRange.endDate}`
                : ''
            } `}
            type="secondary"
            size="small"
            action={clearDateSelection}
            icon="close"
          />
        )}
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
                style={{marginTop: 200}}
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
      {/* <SliderModalV2
        ref={modalRef}
        snapPoint={Util.Functions.GetDeviceDimensions().height}>
        <BeneficiariesDashboard
          isHelpCenterRoute={true}
          onBeneficiarySelect={handleBeneficiarySelect}
        />
      </SliderModalV2> */}
    </View>
  );
};

export default CardTicketTransaction;
