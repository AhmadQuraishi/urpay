// @flow

import getTestId from 'urpay/utils/getTestId';
import React, {useState} from 'react';
import {I18nManager, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';

import Button from '../../components/ButtonV2';
import {Beneficiaries_SendMoney_Context} from '../sendMoney.beneficiaries.create';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import type {SendMoneyToURPayContextType} from './sendMoneyToURPayProcess';
import Text from '../../components/Text';
import {CostumeKeyboard} from '../../components/CostumKeyboard';
import type {FamilyMemberType} from '../../api/family.types';
import find from 'lodash/find';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {
  getContactsList,
  getFamilyMembers,
  getOptimizedContacts,
  getUserTierCode,
} from 'urpay/redux/redux.selectors';
import languageUtil from 'urpay/utils/languageUtil';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  onSubmit: (kidAccount?: FamilyMemberType) => void,
};
const SendMoneyToURPayProcessMobileForm = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const familyMembers = useSelector(getFamilyMembers);
  const contactsList = useSelector(getContactsList);
  const tierCode = useSelector(getUserTierCode);
  const optimizedContacts = useSelector(getOptimizedContacts);

  const multiStepContext: SendMoneyToURPayContextType =
    React.useContext(MultiStepFlowContext);
  React.useContext(Beneficiaries_SendMoney_Context);
  const [submitting, setSubmitting] = React.useState(false);
  const [notAllowed, setNotAllowed] = useState(false);
  const userMobileNumber = React.useRef(null);
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const [mobileNumber, setMobileNumber] = React.useState('');
  const costumeKeyboardRef = React.useRef();
  const data = familyMembers;
  React.useEffect(() => {
    return () => {
      contactsList;
      userMobileNumber.current = null;
    };
  }, []);

  const onInputChange = (value: string) => {
    if (value.length > 8) return;
    setMobileNumber(value);
  };

  const onSubmit = async () => {
    if (mobileNumber.length < 8) {
      dispatch(SetToast(t('general.messages.14'), 'danger'));
      return;
    }
    setSubmitting(true);

    const mobileWithOutCode = '05' + mobileNumber;

    const finalMobile = `${
      Util.Constants.COUNTRY_CODE
    }${mobileWithOutCode.substring(1)}`;
    try {
      //check if the user has URPay account
      const response =
        await API.API_Calls.ConsumerMng.getConsumerProfileDisplayDetails({
          mobile: finalMobile,
        });
      if (response.withError) {
        Util.Functions.isRateLimitExceeded(response.errorCode) &&
          setNotAllowed(true);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      } else {
        if (tierCode !== 'EXTERNAL_FAMILY') {
          try {
            const contactResponse =
              await API.API_Calls.General.consumerContactsFilter2({
                mobileContacts: [finalMobile],
              });
            if (!contactResponse.withError) {
              let urPayFound = find(contactResponse.body.activeMobileContacts, {
                mobileNumber: finalMobile,
              });
              if (
                urPayFound &&
                urPayFound.productTierCode === 'EXTERNAL_FAMILY'
              ) {
                setSubmitting(false);
                dispatch(SetToast(t('Login.Contacts.ErrorMsg3'), 'danger'));
                return;
              }
            }
          } catch (err) {
            Util.Functions.isRateLimitExceeded(response.errorCode) &&
              setNotAllowed(true);
            console.error('consumerContactsFilter2', err);
          }
        }

        let name =
          optimizedContacts !== undefined
            ? optimizedContacts[finalMobile]
            : undefined;
        if (name === undefined) {
          name = languageUtil.translate(response.body.name);
        }
        multiStepContext.setFlowDetails({
          isURPay: true,
          mobile: finalMobile,
          formattedMobile: mobileWithOutCode,
          name: name,
          backendName: languageUtil.translate(response.body.name),
          userImg: response.body.img,
        });
        if (data) {
          const findAccount: FamilyMemberType | void = data.find(
            (item) => item.mobileNumber === finalMobile
          );

          if (findAccount) {
            const isArbTier =
              findAccount.wallets[0].tierId === Util.Constants.TIERS_LIST.ARB &&
              tierCode !== 'EXTERNAL_FAMILY';
            if (isArbTier) {
              dispatch(SetToast(t('Login.Contacts.ErrorMsg3'), 'danger'));
              return;
            }
            setSubmitting(false);
            props.onSubmit(findAccount);
            return;
          }
        }
        multiStepContext.setActiveStep(1);
      }
    } catch (e) {
      //todo handle not found user or in-active
      if (true) {
        Util.Functions.Alert(
          t('transfer.notUrPayCustomer'),
          t('transfer.messages.8'),
          '34',
          t('transfer.yes'),
          t('transfer.no'),
          (x, isSuccess) => {
            if (isSuccess) {
              multiStepContext.setFlowDetails({
                mobile: finalMobile,
                isURPay: false,
                formattedMobile: mobileWithOutCode,
              });
              if (data) {
                const findAccount: FamilyMemberType | void = data.find(
                  (item) => item.mobileNumber === finalMobile
                );
                if (findAccount) {
                  const isArbTier =
                    findAccount.wallets[0].tierId ===
                      Util.Constants.TIERS_LIST.ARB &&
                    tierCode !== 'EXTERNAL_FAMILY';
                  if (isArbTier) {
                    dispatch(SetToast(t('Login.Contacts.ErrorMsg3'), 'danger'));
                    return;
                  }
                  setSubmitting(false);
                  props.onSubmit(findAccount);
                  return;
                }
              }
              multiStepContext.setActiveStep(1);
            } else {
              multiStepContext.close();
            }
          }
        );
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    }
  };

  return (
    <View
      {...getTestId('View.3d511707-c80d-44ad-98ae-a3762419b975')}
      style={{
        height: '100%',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginHorizontal: 20,
        paddingBottom: 20,
      }}>
      <View
        {...getTestId('View.2ba84097-903e-4d4f-82e8-efec933ee8bd')}
        style={{
          flex: 1,
          flexDirection: 'row',
          alignItems: 'center',
          marginVertical: 40,
        }}>
        <View
          {...getTestId('View.0ad549c8-29d2-409e-be20-833fae6f66db')}
          pointerEvents="none"
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
          }}>
          <Text
            {...getTestId('Text.0f7e9cdc-da90-4f01-ba40-92631fb60e1c')}
            size={30}
            color={AppStylesV2.content_paragraph}
            align={'left'}>
            05
          </Text>
          <Text
            {...getTestId('Text.3ab5fab4-c0fb-40f2-b719-866652cb9204')}
            size={30}
            align={'left'}>
            {mobileNumber}
          </Text>
        </View>
      </View>
      <View
        {...getTestId('View.082ed223-b75c-4b18-bb2a-580602767d49')}
        style={{
          width: '100%',
          alignItems: 'center',
        }}>
        <CostumeKeyboard
          {...getTestId('CostumeKeyboard.5a20685a-066b-4309-81b6-b62dbe215f07')}
          withDot={false}
          ref={costumeKeyboardRef}
          onTextChange={onInputChange}
          maxLength={8}
        />
        <Button
          label={t('dashboard.next')}
          action={onSubmit}
          style={{marginTop: 20}}
          disabled={submitting || mobileNumber.length < 8 || notAllowed}
          loading={submitting}
        />
      </View>
    </View>
  );
};
export default SendMoneyToURPayProcessMobileForm;
