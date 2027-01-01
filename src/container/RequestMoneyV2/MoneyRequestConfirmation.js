// @flow
import getTestId from 'urpay/utils/getTestId';
import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {StyleSheet, View, ScrollView} from 'react-native';
import {Util} from 'urpay/utils';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import Text from '../../components/TextV2/TextV2';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserMobile, getUserWallets} from 'urpay/redux/redux.selectors';
import {AppHeader} from 'src/components/AppHeaderV2';
import {Avatar} from 'src/components/Avatar';
import LabelValueColumn from 'src/components/LabelValueV2/LabelValueColumn';
import {PageDivider} from 'src/components/PageDivider';
import Button from 'src/components/ButtonV2';
import {SingleContact} from 'src/components/contactsListWithCheckbox';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {AmountCurrency} from 'src/components/AmountCurrency';

const MoneyRequestConfirmation = () => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();

  const userMobile = useSelector(getUserMobile);
  const userWallets = useSelector(getUserWallets);

  const dispatch = useDispatch();
  const [loading, setLoading] = React.useState(false);
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const [image, setImage] = useState(undefined);

  const [contacts, setContacts] = useState([]);
  const [notAllowed, setNotAllowed] = useState(false);
  useEffect(() => {
    setContacts(getContacts);
  }, []);

  useEffect(() => {
    const contactData = getContacts;
    if (contactData?.length === 1) {
      setTimeout(async () => {
        try {
          const response =
            await API.API_Calls.ConsumerMng.getConsumerProfileDisplayDetails({
              mobile: contactData?.[0]?.mobile,
            });
          if (response.withError) {
            Util.Functions.isRateLimitExceeded(response.errorCode) &&
              setNotAllowed(true);
            dispatch(
              SetToast(
                API.getErrorMessage(response.errorCode, response),
                'danger'
              )
            );
          } else {
            if (response.body?.img) {
              setImage(response.body?.img);
            }
          }
        } catch (e) {
          Util.Functions.isRateLimitExceeded(e.errorCode) &&
            setNotAllowed(true);
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
      });
    }
  }, []);

  const getContacts = React.useMemo(() => {
    const newArray = [];

    if (multiStepContext?.multiContactData) {
      //for multi contact request
      Object.values(multiStepContext?.multiContactData.contacts).map(
        (value) => {
          newArray.push({
            label: value.name,
            value: Util.Functions.MoneyFormat(value.amount),
            type: 'amount',
            mobile: value?.mobile,
          });
        }
      );
    } else {
      //for single contact request
      Object.values(multiStepContext.selectedContacts).forEach((value) => {
        newArray.push({
          label: value.fullName,
          value: Util.Functions.MoneyFormat(value.amount),
          type: 'amount',
          mobile: value?.mobile,
        });
      });
    }

    return newArray;
  }, []);

  const requestMoneyFromContact = async () => {
    try {
      let response;
      setLoading(true);
      if (Object.keys(multiStepContext.selectedContacts).length <= 1) {
        const response = await API.API_Calls.MoneyRequest.moneyRequestCreate({
          amount: Number(
            parseFloat(
              Object.values(multiStepContext.selectedContacts)[0].amount
            ).toFixed(2)
          ),
          currency: 'SAR',
          receiverMobileNumber: Object.keys(
            multiStepContext.selectedContacts
          )[0],
          nationality: Object.values(multiStepContext.selectedContacts)?.[0]
            ?.nationality,
          requesterMobileNumber: userMobile,
          requesterWalletNumber: userWallets[0].id,
          receiverName: Object.values(multiStepContext.selectedContacts)[0]
            ?.fullName,
          transactionRequestType:
            Util.Constants.TRANSACTION_REQUEST_TYPES.CONSUMER_MONEY_REQUEST,
          transactionPurpose: '001',
          transactionDescription: multiStepContext.note.trim(),
        });
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        } else {
          multiStepContext.next();
        }
      } else {
        response = await API.API_Calls.MoneyRequest.moneyRequestBulkCreate({
          transactionRequestType:
            Util.Constants.TRANSACTION_REQUEST_TYPES.CONSUMER_MONEY_REQUEST,
          transactionPurpose: '001',
          transactionDescription: multiStepContext.note.trim(),
          requesterWalletNumber: userWallets[0].id,
          requesterMobileNumber: userMobile,
          subMoneyRequests: multiStepContext?.multiContactData.contacts.map(
            (x) => ({
              amount: {
                value: Number(parseFloat(x.amount).toFixed(2)),
                currency: x.currency,
              },
              receiverMobileNumber: x.mobile,
              nationality: x.nationality,
            })
          ),
        });
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        } else {
          multiStepContext.next();
        }
      }
      setLoading(false);
    } catch (e) {
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const getSelectedSingleContact = () => {
    if (contacts && contacts?.length === 1) {
      return multiStepContext.selectedContacts?.[contacts?.[0]?.mobile];
    }
    return null;
  };

  return (
    <View
      {...getTestId('View.ad244e39-6bcd-4c02-99af-683e2635a5c7')}
      style={styles.container}>
      {/* <View {...getTestId('View.bd250838-270b-49ec-b9a1-0cc388d1b290')}> */}
      <AppHeader
        type="ACTION"
        headerText={t('W2W.Confirmation.Header')}
        leftIcon={{
          icon: 'ArrowLeft',
          iconBgColor: AppStylesV2.background_light_10,
          fill: AppStylesV2.content_inverted,
          action: () => multiStepContext.prevStep(),
        }}
        rightIcon={[
          {
            icon: 'Cancel',
            iconBgColor: AppStylesV2.background_light_10,
            fill: AppStylesV2.content_inverted,
            action: () => multiStepContext.closeModel(),
          },
        ]}
      />
      <View
        {...getTestId('View.8a2d0a1b-1a6c-4a4b-9d9e-6d6e6d6d6d6d')}
        style={styles.contentContainer}>
        {contacts && contacts?.length === 1 && (
          <View
            {...getTestId('View.8a2d9a1b-1a6c-4a0b-9d9e-6d6e6d6e6d6x')}
            style={styles.contactDetailsBox}>
            <Avatar
              type={
                image
                  ? 'img'
                  : getSelectedSingleContact()?.isURPay ||
                      getSelectedSingleContact()?.fullName
                    ? 'text'
                    : 'icon'
              }
              name={
                image
                  ? Util.Functions.GetProfileImageURI(image)
                  : getSelectedSingleContact()?.isURPay ||
                      getSelectedSingleContact()?.fullNamee
                    ? contacts?.[0]?.label || 'name'
                    : 'mobile'
              }
              size={42}
              bgColor={
                getSelectedSingleContact()?.isURPay ||
                getSelectedSingleContact()?.fullName
                  ? Util.Functions.GetNameBgColor('name')
                  : AppStylesV2.solid_color_25
              }
              color={AppStylesV2.content_inverted}
              secondaryIcon={
                getSelectedSingleContact()?.isURPay &&
                getSelectedSingleContact()?.fullName
                  ? {
                      type: 'icon',
                      name: 'URPayLogoCircle',
                      borderColor: AppStylesV2.border_light_accent,
                      height: 16,
                      width: 16,
                    }
                  : undefined
              }
            />
            <Text
              size={24}
              color={AppStylesV2.content_inverted}
              align={'center'}
              style={styles.contactName}>
              {contacts?.[0]?.label}
            </Text>
            <Avatar
              color={AppStylesV2.content_inverted}
              type={'icon'}
              size={34}
              onPress={() => {
                multiStepContext.setActiveStep(0);
              }}
              bgColor={AppStylesV2.header_action_icon_background}
              name={'edit'}
            />
          </View>
        )}
        {contacts && contacts?.length === 1 && (
          <PageDivider
            {...getTestId('PageDivider.569f0068-c3df-415b-b644-03ec8e35d927')}
            borderColor={AppStylesV2.header_action_icon_background}
            style={styles.pageDivider}
          />
        )}
        <Text
          size={12}
          color={AppStylesV2.background_light_50}
          weight={'light'}
          align={'center'}
          style={styles.pageTitle}>
          {t('Confirmation.Title')}
        </Text>
        <View
          {...getTestId('View.5e29458e-97ea-4d36-b2a9-4a8ba65a887d')}
          style={styles.amountContainer}>
          <AmountCurrency
            currency={t('general.sar')}
            amount={
              contacts?.length === 1
                ? contacts?.[0]?.value
                : multiStepContext?.multiContactData?.total
            }
            amountColor={AppStylesV2.content_inverted}
            currencyColor={AppStylesV2.content_inverted}
            currencyStyle={{marginBottom: 2}}
            style={{marginTop: 20}}
            amountSize={'40'}
            currencySize={'32'}
          />
          <Avatar
            color={AppStylesV2.content_inverted}
            type={'icon'}
            size={34}
            style={styles.editAvatarStyle}
            onPress={() => {
              multiStepContext.setActiveStep(1);
            }}
            bgColor={AppStylesV2.header_action_icon_background}
            name={'edit'}
          />
        </View>
      </View>
      <View style={styles.scrollingContainer}>
        <ScrollView
          {...getTestId('ScrollView.530f78cd-2cae-4d57-8033-5d319831b400')}
          style={styles.contactsContainer}>
          {contacts && contacts?.length > 1 && (
            <View
              {...getTestId('View.82ea5f93-c4e6-437f-8658-c91f9c7f94f5')}
              style={styles.contactContainerBox}>
              {contacts?.map((item, index) => {
                return (
                  <View
                    {...getTestId('View.a0dbf2a8-721e-44a8-950f-2905c6f51612')}
                    key={`${item.mobile}-${index}`}
                    style={styles.contactBox}>
                    <SingleContact
                      {...getTestId(
                        'SingleContact.95a9cc5c-674e-45a7-a3c6-82b456a0b714'
                      )}
                      hideLine
                      item={{...item, fullName: item?.label}}
                      hideCheck={true}
                      nameContainerStyle={styles.contactnameContainerStyle}
                    />
                    <View
                      {...getTestId(
                        'View.924d3642-3951-49d8-8178-bbf9472a2d2e'
                      )}
                      style={styles.amountInputBox}>
                      <AmountCurrency
                        index={index}
                        amount={item?.value}
                        currency={t('general.sar')}
                        amountColor={AppStylesV2.content_paragraph}
                        currencyColor={AppStylesV2.content_paragraph}
                        amountSize={16}
                        currencySize={12}
                        amountStyle={{marginBottom: -1}}
                      />
                    </View>
                  </View>
                );
              })}
            </View>
          )}
          <View
            {...getTestId('View.82ea5f93-c4e6-437f-8658-c91f9c7f94f5')}
            style={styles.valueContainer}>
            <LabelValueColumn
              {...getTestId(
                'LabelValueColumn.e5e0ba48-fbe4-4005-aff3-239fd8279a88'
              )}
              data={[
                {
                  label: t('MoneyReq.AddNote.PlaceHolder'),
                  value: multiStepContext?.note || '-',
                  rightBtn: {
                    label: t('Edit.Button'),
                    icon: 'Edit',
                    action: () => {
                      multiStepContext.setActiveStep(2);
                    },
                  },
                },
              ]}
            />
          </View>
        </ScrollView>
      </View>

      <View
        {...getTestId('View.38164c4d-bd63-4e2c-9592-ff7c0a7d7f28')}
        style={{
          paddingHorizontal: 16,
        }}>
        <Button
          label={t('ReqMoney.AddMoney5.PrimaryButton')}
          action={requestMoneyFromContact}
          loading={loading}
          disabled={loading || notAllowed}
        />
      </View>
    </View>
  );
};

export default MoneyRequestConfirmation;

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      height: '100%',
      backgroundColor: AppStylesV2.background_default,
      justifyContent: 'space-between',
      paddingBottom: 32,
    },
    scrollingContainer: {flex: 1},
    contactsContainer: {
      height: '100%',
      alignSelf: 'stretch',
      marginVertical: 16,
    },
    contentContainer: {
      alignSelf: 'stretch',
      backgroundColor: AppStylesV2.background_action,
      borderBottomLeftRadius: 24,
      borderBottomRightRadius: 24,
      paddingHorizontal: 16,
      paddingVertical: 24,
    },
    contactName: {
      marginHorizontal: 8,
      fontWeight: '500',
      lineHeight: 28,
      letterSpacing: -0.5,
    },
    contactBox: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    pageDivider: {marginVertical: 16, height: 1},
    pageTitle: {
      lineHeight: 14.4,
      fontWeight: '500',
      letterSpacing: -0.5,
      marginBottom: 8,
    },
    amountContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
    },
    editAvatarStyle: {marginStart: 8, alignSelf: 'center'},
    contactDetailsBox: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    contactContainerBox: {
      marginTop: 24,
      marginHorizontal: 16,
    },
    contactnameContainerStyle: {
      flexGrow: 0,
      maxWidth: '60%',
      marginLeft: 4,
    },
    valueContainer: {
      marginVertical: 24,
      marginHorizontal: 16,
      borderRadius: 16,
      padding: 16,
      paddingTop: 8,
      backgroundColor: AppStylesV2.background_light,
    },
    amountInputBox: {
      flexDirection: 'row',
      alignItems: 'center',
      position: 'absolute',
      right: 0,
    },
    inputStyle: {
      fontSize: 16,
      backgroundColor: 'transparent',
      color: AppStylesV2.content_heading,
    },
    sarStyle: {
      textAlignVertical: 'center',
      marginBottom: 1.5,
    },
  });
