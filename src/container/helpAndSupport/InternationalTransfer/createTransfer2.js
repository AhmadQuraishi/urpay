//@flow

import getTestId from 'urpay/utils/getTestId';
import React, {useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {TouchableOpacity, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';

import moment from 'moment';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils';

import {ActivityIndicator} from '../../../components/ActivityIndicator';
import {AmountCurrency} from '../../../components/AmountCurrency';
import {Avatar} from '../../../components/Avatar';
import ButtonV2 from '../../../components/ButtonV2';
import {CircleIconView} from '../../../components/CircleIconView';
import {Radio_Button} from '../../../components/InputFieldsV2/RadioButton/radioButton';
import {ListView} from '../../../components/ListView';
import {MultiStepFlowContext} from '../../../components/MultiStepFlow/multiStepFlow';
import {PageSpace} from '../../../components/PageSpace/pageSpace';
import Text from '../../../components/TextV2';
import EmptyComponent from '../components/emptyComponent';
import {useTheme} from 'src/Theme/useTheme';

const CreateTransfer2 = (props) => {
  const {AppStylesV2} = useTheme();
  const dispatch = useDispatch();
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const {t} = useTranslation();
  const [data, setData] = useState([]);
  const [showTags, setShowTags] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [active, setActive] = React.useState('submitted');
  const [buttonLoading, setButtonLoading] = React.useState(false);
  const pageDetails = useRef({
    pageNumber: 0,
    recordPerPage: 10,
    numberOfRecords: null,
  });

  const userWallets = useSelector(getUserWallets);

  React.useEffect(() => {
    const {pageNumber} = pageDetails.current;
    callAPI(pageNumber, active).then();
  }, []);

  const callAPI = async (
    pageNumber = active === 'submitted' ? 0 : 1,
    activeType: string
  ) => {
    try {
      if (activeType === 'submitted') {
        if (pageNumber === 0) {
          setData(null);
        }
        const response = await API.API_Calls.Transfers.transactionHistory({
          walletNum: userWallets?.[0].id,
          offset: pageNumber * pageDetails.current.recordPerPage,
          limit: pageDetails.current.recordPerPage,
          sign: 'DEBIT',
          type: `${Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM}`,
        });

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        } else {
          //update number of records
          pageDetails.current = {
            ...pageDetails.current,
            numberOfRecords: response.body.transactionsCount,
          };
          if (pageNumber === 0) {
            setData([...response.body.transactions]);
          } else {
            setData([...(data || []), ...response.body.transactions]);
          }
          setShowTags(true);
          // props.setLoaderState();
        }
      } else {
        if (pageNumber === 1) {
          setData(null);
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
        } else {
          //update number of records
          pageDetails.current = {
            ...pageDetails.current,
            numberOfRecords: response.body.transactionsCount,
          };
          if (response.body.transactions !== null) {
            if (pageNumber === 1) {
              setData([...response.body.transactions]);
            } else {
              setData([...(data || []), ...response.body.transactions]);
            }
            setShowTags(true);
            // props.setLoaderState();
          } else {
            setData([]);
          }
        }
      }
    } catch (e) {
      if (e?.errorCode === 'E430063') {
        if (data === null) {
          setData([]);
        }
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    }
  };

  const renderItem = React.useCallback(
    ({item, index}) => {
      let showData;
      showData = Util.Functions.GetTransactionListData(item);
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
                {...getTestId(
                  'AmountCurrency.2f865b8b-86b9-4529-901b-f78ef8c11705'
                )}
                amountColor={AppStylesV2.content_paragraph}
                currencyColor={AppStylesV2.content_paragraph}
                amount={showData?.amount}
                currency={t('general.sar')}
                amountSize={18}
                currencySize={12}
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
      if (pageNumber * recordPerPage >= 0 || numberOfRecords == -1) resolve();
      if (pageNumber * recordPerPage >= numberOfRecords) {
        resolve();
      } else {
        const newPageNumber = pageNumber + 1;
        pageDetails.current = {
          ...pageDetails.current,
          pageNumber: pageDetails.current.pageNumber + 1,
        };
        await callAPI(pageDetails.current.pageNumber, active);
        resolve();
      }
    });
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
          deliveryOption: 'H2H_CASH', // MG: 'WILL_CALL'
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
        {...getTestId('View.df6a50d1-d568-46fb-a459-ebcb5199ed12')}
        style={{padding: 10, paddingHorizontal: AppStylesV2.page_padding}}>
        <Text
          {...getTestId('Text.e2da6a25-b557-433d-a84b-6e0d86313fb5')}
          weight={'regular'}
          color={AppStylesV2.content_heading}
          size={24}>
          {t('Help.Transactions.Section')}
        </Text>
        <PageSpace
          {...getTestId('PageSpace.9f7e8d5b-1621-41f1-a0f6-9733d41a2792')}
        />
      </View>
      <View
        {...getTestId('View.775f3866-01e3-4a7c-afcd-e4f331d513ea')}
        style={{
          flex: 1,
          paddingHorizontal: 5,
        }}>
        {data === null ? (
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
