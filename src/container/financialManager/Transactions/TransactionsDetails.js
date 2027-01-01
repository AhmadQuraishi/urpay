import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {useNavigation, useRoute} from '@react-navigation/core';
import {transactionListingStyles as style} from './style';
import Text from '../../../components/TextV2';
import PageContainer from '../../../components/PageContainer';
import {Util} from '../../../util';
import {AppHeader} from '../../../components/AppHeaderV2';
import {Avatar} from '../../../components/Avatar';
import Icon from '../../../components/IconsV2';
import BottomSheetWithActionButtons from '../../../components/BottomSheetWithActionButtons';
import {SetToast} from '../../../redux/redux.actions/setToast';
import API from '../../../api';
import {ActivityIndicator} from '../../../components/ActivityIndicator';
import {AmountCurrency} from '../../../components/AmountCurrency';
import {
  getAccountUsedData,
  getFormattedDate,
  getMerchantSectionData,
  getScreenshotData,
  getShareData,
  getShareText,
  getTransactionData,
} from '../Functions';
import {getUserConsumerName} from '../../../redux/redux.selectors';
import {AccountViewShot} from '../../../components/AccountViewShotV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

const SectionBox = ({label, value}) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  return (
    <View
      {...getTestId('View.038776f7-e39f-4018-b417-bb739b50b8da')}
      style={styles.detailsSectionBox}>
      <View
        {...getTestId('View.ca61ef73-d52c-4e58-a7ba-36a252f65ac4')}
        style={styles.detailsBox}>
        <Text
          {...getTestId('Text.9078f641-6f23-45a1-b8f8-4b93b26210f0')}
          numberOfLines={1}
          size={'12'}
          color={AppStylesV2.content_paragraph}>
          {t(label)}
        </Text>
      </View>
      <View
        {...getTestId('View.c6d920ab-0c2d-483e-9c3b-6cc9d01a4d4b')}
        style={[styles.detailsBox, {alignItems: 'flex-end'}]}>
        <Text
          {...getTestId('Text.52ca37cb-c17e-436a-b587-e6d9e512483e')}
          numberOfLines={1}
          size={'12'}
          color={AppStylesV2.content_heading}>
          {value || '-'}
        </Text>
      </View>
    </View>
  );
};

const TransactionsDetails = () => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const routerParams = useRoute();
  const consumerName = useSelector(getUserConsumerName);
  const [data, setData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [showModal, setModalVisibility] = React.useState(false);
  const [shareImage, setShareImage] = React.useState(undefined);
  const transactionDetails = routerParams?.params?.transactionDetails;

  const refinedData = getTransactionData(transactionDetails, t);
  const transaData =
    data && getShareData(transactionDetails, data, consumerName, t);

  React.useEffect(() => {
    callAPI();
  }, []);

  const callAPI = async () => {
    setLoading(true);
    try {
      const response =
        await API.API_Calls.FinancialManager.getTransationDetails({
          transactionId: transactionDetails?.transactionId,
        });
      if (response.withError === true) {
        setLoading(false);
        setData([]);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        goBack();
      } else {
        setLoading(false);
        setData(response?.transactionDetails);
      }
    } catch (e) {
      setData([]);
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      goBack();
    }
  };

  const goBack = () => {
    navigation.goBack();
  };
  const handleShare = () => {
    setModalVisibility(!showModal);
  };

  // share as text
  const handleShareAsText = () => {
    handleShare();
    const transacData =
      data && getShareData(transactionDetails, data, consumerName, t);
    const sharedMessage = getShareText(
      transactionDetails?.transactionType,
      transacData,
      t
    );
    Util.Functions.Share(sharedMessage);
  };

  // share as PDF
  const handleShareAsPDF = async () => {
    if (!transaData) {
      return;
    }
    Util.Functions.ShareImage(transactionDetails?.title, shareImage, 'urpay');
    handleShare();
  };

  const merchantData = getMerchantSectionData(
    transactionDetails?.transactionType,
    transaData
  );
  const isCredit = transactionDetails?.isCredit;
  // const indication = isCredit ? '+' : '-';
  return (
    <PageContainer
      {...getTestId('PageContainer.f0a3c0f5-a574-4b70-a038-289919fdf417')}
      withScroll={false}
      withPadding={false}
      withBottomPadding={false}
      bgColor={AppStylesV2.background_default}
      style={{
        height: Util.Functions.GetDeviceDimensions().height,
      }}>
      <AppHeader
        headerText={t('TransactionDetails.Header')}
        headercolor={AppStylesV2.content_heading}
        bgColor={'transparent'}
        leftIcon={{
          icon: 'ArrowLeft',
          fill: AppStylesV2.primary,
          action: goBack,
        }}
        rightIcon={[
          {
            icon: 'Cancel',
            action: goBack,
          },
        ]}
        style={{marginBottom: 32}}
        statusBarStyle={'dark-content'}
      />
      {loading ? (
        <View {...getTestId('View.e3d5180c-eea3-4556-93e0-5f298e9d2bda')}>
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.fc2027de-1985-438b-87c2-65a3e5af1196'
            )}
            size={'large'}
          />
        </View>
      ) : (
        <PageContainer
          {...getTestId('PageContainer.924fe67d-a83d-43ff-93c0-3ad7abe1e5ac')}
          withScroll={true}
          withPadding={true}
          withBottomPadding={false}
          bgColor={AppStylesV2.background_default}>
          <View
            {...getTestId('View.e3c5de17-0eff-4856-975a-f26cc5dc9edb')}
            style={styles.detailsContainer}>
            <View
              {...getTestId('View.3ff462d8-5743-40be-9011-2c01fe02d4f7')}
              style={styles.headerBox}>
              <View
                {...getTestId('View.04b1007e-38ce-4d80-8db1-b9c29730cf04')}
                style={styles.avatarContainer}>
                <Avatar
                  type={refinedData?.avatar?.type}
                  name={refinedData?.avatar?.name}
                  size={42}
                  bgColor={refinedData?.avatar?.bgColor}
                  color={
                    refinedData?.avatar?.type === 'text'
                      ? AppStylesV2.content_inverted
                      : 'transparent'
                  }
                  secondaryIcon={{
                    type: refinedData?.secondaryIcon?.type,
                    name: refinedData?.secondaryIcon?.name,
                    color: AppStylesV2.content_inverted,
                    borderColor: AppStylesV2.border_default,
                    bgColor: AppStylesV2.background_default,
                    height: 16,
                    width: 16,
                    imgStyle:
                      refinedData?.secondaryIcon?.type !== 'icon'
                        ? {
                            height: 12,
                            width: 12,
                          }
                        : {},
                    resizeMode: 'contain',
                  }}
                  need2Chars={true}
                />
                <View
                  {...getTestId('View.c90e15ee-a48d-4e55-ac23-186bcfbc78dd')}
                  style={{marginHorizontal: 8}}>
                  <Text
                    {...getTestId('Text.85484ace-71cc-444c-bfae-e0f45828f9e1')}
                    size={'14'}
                    color={AppStylesV2.content_heading}
                    style={{marginBottom: 3.6}}>
                    {merchantData && merchantData?.value
                      ? merchantData?.value
                      : transactionDetails?.title}
                  </Text>
                  <Text
                    {...getTestId('Text.53537e32-87f3-4f5a-aeae-29536bded680')}
                    size={'11'}
                    color={AppStylesV2.content_paragraph}>
                    {transactionDetails?.title}
                  </Text>
                </View>
              </View>
              <View
                {...getTestId('View.ae9c2027-3214-41e5-8e4b-1c8838844847')}
                style={styles.amountContainer}>
                {/* <Text
                  size={'18'}
                  color={
                    isCredit
                      ? AppStylesV2.content_positive
                      : AppStylesV2.content_negative
                  }>
                  {indication}
                </Text> */}
                <AmountCurrency
                  {...getTestId(
                    'AmountCurrency.72c886f3-b0ca-4c16-9fcd-e6f3dcdd855e'
                  )}
                  currency={transactionDetails?.currency}
                  amount={transaData?.total}
                  amountColor={
                    isCredit
                      ? AppStylesV2.content_positive
                      : AppStylesV2.content_negative
                  }
                  currencyColor={
                    isCredit
                      ? AppStylesV2.content_positive
                      : AppStylesV2.content_negative
                  }
                  currencyStyle={{marginBottom: 1}}
                  amountSize={16}
                  currencySize={11}
                />
              </View>
            </View>
            <SectionBox
              {...getTestId('SectionBox.7bd2131b-1c97-452c-9a8d-cfb9c179138c')}
              label={'OB.PosTransaction.Label3'}
              value={transaData?.transactionType}
            />
            <SectionBox
              {...getTestId('SectionBox.490e26b3-51a9-4665-83bd-1eb9f4f90519')}
              label={'OB.PosTransaction.Label1'}
              value={transaData?.referenceNumber}
            />
            <SectionBox
              {...getTestId('SectionBox.5e95a39a-7630-4c81-9c9f-bb8354c9f8c1')}
              label={'OB.PosTransaction.Label5'}
              value={getAccountUsedData(transaData?.bankName)}
            />
            <SectionBox
              {...getTestId('SectionBox.2bbfba50-ed3a-4f2f-a6f8-81703f750555')}
              label={'OB.PosTransaction.Label2'}
              value={getFormattedDate(transaData?.date)}
            />
            {merchantData && (
              <SectionBox
                {...getTestId(
                  'SectionBox.2ff40401-4328-47c6-af61-7627c44c2c0d'
                )}
                label={merchantData?.label}
                value={merchantData?.value}
              />
            )}
            <SectionBox
              {...getTestId('SectionBox.eafc4a4b-fc91-4092-baec-f0a42a816fee')}
              label={'OB.PosTransaction.Label6'}
              value={`${transaData?.total} ${transaData?.currency}`}
            />
            <SectionBox
              {...getTestId('SectionBox.6766849f-7946-402e-9d22-313ff1cad876')}
              label={'OB.PosTransaction.Label7'}
              value={`${transaData?.fees} ${transaData?.currency}`}
            />
            <SectionBox
              {...getTestId('SectionBox.e7439155-abdc-4609-8842-c5b03da06d16')}
              label={'OB.PosTransaction.Label8'}
              value={`${transaData?.vat} ${transaData?.currency}`}
            />
            {/* <SectionBox
              label={'OB.PosTransaction.Label9'}
              value={`${transaData?.total} ${transaData?.currency}`}
            /> */}
          </View>
          <TouchableOpacity
            {...getTestId(
              'TouchableOpacity.a46a627c-312c-4da1-937d-ab60490c809e'
            )}
            activeOpacity={0.8}
            style={styles.shareIcon}
            onPress={handleShare}>
            <Icon
              {...getTestId('Icon.136ae2c9-61b3-4dbf-b7ba-dc16f981f3d5')}
              name="ShareReferralLink"
              height={24}
              width={24}
            />
          </TouchableOpacity>
        </PageContainer>
      )}

      {showModal && (
        <BottomSheetWithActionButtons
          {...getTestId(
            'BottomSheetWithActionButtons.b8f47075-4f06-4f94-81f7-56e61f511794'
          )}
          show={showModal}
          title={t('IntTransfer.Share.Title')}
          description={t('IntTransfer.Share.Description')}
          onBackPress={handleShare}
          withIcon={false}
          actionButtons={[
            {
              title: t('ShareAsText.Button'),
              type: 'secondary',
              style: {
                marginBottom: 16,
              },
              action: handleShareAsText,
            },
            {
              title: t('ShareAsImage.Button'),
              type: 'primary',
              style: {},
              action: handleShareAsPDF,
            },
          ]}
          titleStyle={{marginTop: 30}}
          containerStyle={{
            minHeight: Util.Functions.GetDeviceDimensions().height / 2.5,
          }}
        />
      )}
      {!shareImage && transaData && (
        <AccountViewShot
          {...getTestId('AccountViewShot.6422b7be-d444-48a9-8e67-5f9cd7f54509')}
          onCaptureImage={(uri) => {
            if (!shareImage) {
              setShareImage(uri);
            }
          }}
          list={getScreenshotData(
            transactionDetails?.transactionType,
            transactionDetails?.title,
            transaData,
            merchantData,
            t
          )}
          withContactNumber={true}
          title={transactionDetails?.title}
        />
      )}
    </PageContainer>
  );
};

export default TransactionsDetails;
