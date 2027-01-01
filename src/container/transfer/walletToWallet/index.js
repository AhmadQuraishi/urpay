import getTestId from 'urpay/utils/getTestId';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import {DeviceEventEmitter, Keyboard, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import find from 'lodash/find';

import {MultiStepFlow} from '../../../components/MultiStepFlow/multiStepFlow';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {
  getFamilyDetails,
  getUserConsumerFirstName,
  getUserTierDetails,
  SetToast,
} from 'urpay/redux/redux.selectors';

import {W2WSelectContacts} from './screens/w2wSelectContacts';

import {SliderModalV2} from '../../../components/SliderModalV2/sliderModalV2';
import {W2WTransferAmount} from './screens/w2wTransferAmount';
import {W2WUnregistered} from './sliders/w2wUnregistered';
import {WALLET_TO_WALLET_INITIAL_STATE} from './WalletToWallet.types';
import {W2WTransferToNewBeneficiary} from './screens/w2wTransferToNewBeneficiary';
import {DirectTopUPSlider} from '../../parentControlDashboard/directTopUPSlider';
import {W2WPurposeOfTransfer} from './screens/w2wPurposeOfTransfer';
import {useRoute} from '@react-navigation/core';
import {useNavigation} from '@react-navigation/native';
import {W2WConfirmation} from './screens/w2wConfirmation';
import {W2WEditNotes} from './screens/w2wEditNotes';
import {W2WOTP} from './screens/w2wOTP';
import {W2WThanks} from './screens/w2wThanks';
import {W2WIVR} from './screens/w2wIVR';
import {ShareW2WTransaction} from '../component/shareW2WTransaction/shareW2WTransaction';
import {buildShareTextMessage} from '../component/shareW2WTransaction/useController';
import InsufficientBalanceModal from '../../../components/InsufficientBalanceModal';
import languageUtil from 'urpay/utils/languageUtil';
import {useTheme} from 'src/Theme/useTheme';
import {ActivityIndicator} from 'src/components/ActivityIndicator';

export const WalletToWallet = () => {
  const {AppStylesV2} = useTheme();
  const route = useRoute();
  const navigation = useNavigation();

  const familyDetails = useSelector(getFamilyDetails);
  const tierDetails = useSelector(getUserTierDetails);
  const consumerFirstName = useSelector(getUserConsumerFirstName);
  const {t} = useTranslation();

  const [state, setState] = useState(WALLET_TO_WALLET_INITIAL_STATE);
  const [selectedContact, setSelectedContact] = useState();
  const [memberAccount, setMemberAccount] = useState();
  const dispatch = useDispatch();
  const modalRef = useRef();
  const balanceModalRef = useRef();
  const shareModalRef = useRef();
  const topUpRefSlider = useRef();
  const [remainingBalance, setRemainingBalance] = useState();

  const walletTransferType = t('general.transactionRequestType.PAY_WALLET');

  const w2wShareData = useMemo(() => {
    if (!state.txnId || !selectedContact) {
      return null;
    }

    return {
      txnId: state.txnId,
      txnTime: state.txnTime,
      amount: state.amount,
      amountCurrency: ` ${t('general.currencies.sar')}`,
      receiverName: selectedContact?.fullName ?? selectedContact?.mobile,
      transactionType: walletTransferType,
    };
  }, [
    state.txnId,
    state.txnTime,
    state.amount,
    selectedContact,
    walletTransferType,
    t,
  ]);

  const getContactName = (contact) => {
    return typeof contact?.name !== 'object'
      ? contact.fullName
      : languageUtil.translate(contact.name);
  };

  const setContactSelectCheck = async (contact, success) => {
    if (!contact) {
      setSelectedContact(null);
      return;
    }
    const finalMobile = contact.mobile;
    const familyMembers = familyDetails.familyMembers;
    try {
      setSelectedContact({
        ...contact,
        fullName: getContactName(contact),
        isURPay: contact.isUrpay || contact.isURPay,
      });
      if (tierDetails.code !== 'EXTERNAL_FAMILY') {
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
              dispatch(SetToast(t('Login.Contacts.ErrorMsg3'), 'danger'));
              return;
            }
          }
        } catch (e) {
          console.error('consumerContactsFilter2', e);
        }
      }

      if (familyMembers) {
        const findAccount = familyMembers.find(
          (item) => item.mobileNumber === finalMobile
        );

        if (findAccount) {
          const isArbTier =
            findAccount.wallets[0].tierId === Util.Constants.TIERS_LIST.ARB &&
            tierDetails.code !== 'EXTERNAL_FAMILY';
          if (isArbTier) {
            dispatch(SetToast(t('Login.Contacts.ErrorMsg3'), 'danger'));
            return;
          }
          setMemberAccount(findAccount);
          topUpRefSlider.current?.open('top');
          return;
        }
      }
      success();
    } catch (e) {
      //todo handle not found user or in-active
      Util.Functions.Alert(
        t('transfer.notUrPayCustomer'),
        t('transfer.messages.8'),
        '34',
        t('transfer.yes'),
        t('transfer.no'),
        (x, isSuccess) => {
          if (isSuccess) {
            if (familyMembers) {
              const findAccount = familyMembers.find(
                (item) => item.mobileNumber === finalMobile
              );
              if (findAccount) {
                const isArbTier =
                  findAccount.wallets[0].tierId ===
                    Util.Constants.TIERS_LIST.ARB &&
                  tierDetails.code !== 'EXTERNAL_FAMILY';
                if (isArbTier) {
                  dispatch(SetToast(t('Login.Contacts.ErrorMsg3'), 'danger'));
                  return;
                }
                setMemberAccount(findAccount);
                topUpRefSlider.current?.open('top');
                return;
              }
            }
            success();
          } else {
            navigation.goBack();
          }
        }
      );
    }
  };

  useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    // Util.SharedProcess.GetContactsList();
    if (route.params?.contact) {
      const contact = route.params?.contact;
      setSelectedContact({
        ...contact,
        fullName: getContactName(contact),
        isURPay: contact.isUrpay || contact.isURPay,
      });
      setState({...state, activeStep: -1});
      setContactSelectCheck(route.params?.contact, () => {
        setState({...state, activeStep: 1});
      }).then();
    }
  }, []);

  return (
    <View
      style={{flexGrow: 1, backgroundColor: AppStylesV2.background_default}}>
      <MultiStepFlow
        {...getTestId('MultiStepFlow.7c1038f6-612e-4219-83b6-5afa2d4ce076')}
        innerContainerStyle={{height: '100%'}}
        activeStep={state.activeStep}
        states={{
          state,
          setState,
          setSelectedContact: setContactSelectCheck,
          selectedContact,
          mergeState: (obj) => setState({...state, ...obj}),
          cross: () => {
            if (route.params?.contact) {
              navigation.goBack();
            } else {
              setState((prev) => ({...prev, activeStep: 0}));
            }
          },
          back: () =>
            setState((prev) => ({
              ...prev,
              activeStep: prev.activeStep - 1,
            })),
          openModal: () => {
            modalRef.current?.open();
          },
          openRemainingBalanceModal: (amount) => {
            Keyboard.dismiss();
            setRemainingBalance(amount);
            balanceModalRef.current?.open();
          },
          openShareSlider: () => {
            shareModalRef.current?.open();
          },
        }}>
        <W2WSelectContacts
          {...getTestId(
            'W2WSelectContacts.397a1595-115a-47c7-8aa4-6fda1f777e77'
          )}
        />
        <W2WTransferAmount
          {...getTestId(
            'W2WTransferAmount.214c4147-f288-47c0-bdc1-397b53d1731b'
          )}
        />
        <W2WTransferToNewBeneficiary
          {...getTestId(
            'W2WTransferToNewBeneficiary.b1c6b64c-2c00-4a45-bb79-04860f31e9f9'
          )}
        />
        <W2WPurposeOfTransfer
          {...getTestId(
            'W2WPurposeOfTransfer.daf4d90d-8421-469c-952c-92601aeec3eb'
          )}
        />
        <W2WConfirmation
          {...getTestId('W2WConfirmation.386359d3-4c4c-4a1b-825c-826ffc519ef1')}
        />
        <W2WEditNotes
          {...getTestId('W2WEditNotes.a5be1e2f-2491-4360-bf83-2709ab6ddd9d')}
        />
        <W2WOTP {...getTestId('W2WOTP.0d39a869-b949-4cb1-917b-26d00fb1502f')} />
        <W2WIVR {...getTestId('W2WIVR.29db64ba-18cc-435f-aa98-91cb0e146c19')} />
        <W2WThanks
          {...getTestId('W2WThanks.330ca1d7-908c-4bec-9b76-8619e470f465')}
          // withBanner={adDetails !== undefined}
          // bannerDetails={adDetails}
        />
      </MultiStepFlow>
      <SliderModalV2
        {...getTestId('SliderModalV2.b24aef09-8947-492e-bfe7-7caba66d71c8')}
        ref={modalRef}
        snapPoint={540}
        bgColor={AppStylesV2.background_default}>
        <W2WUnregistered
          {...getTestId('W2WUnregistered.3308c126-6958-43fd-bb7c-7fd9f21ca52c')}
          closeModal={() => modalRef.current?.close()}
          action={() => {
            modalRef.current?.close();
            if (state.editTransfer) {
              setTimeout(() => setState({...state, activeStep: 4}), 500);
            } else {
              setTimeout(() => setState({activeStep: 1}), 500);
            }
          }}
        />
      </SliderModalV2>
      {w2wShareData && (
        <ShareW2WTransaction
          {...getTestId(
            'ShareW2WTransaction.a1abd27e-1750-443b-9236-28324e07b08b'
          )}
          ref={shareModalRef}
          shareData={w2wShareData}
          onShareText={() => {
            const message = buildShareTextMessage({
              senderName: consumerFirstName,
              shareData: w2wShareData,
              walletTransferType,
            });
            Util.Functions.Share(message);
          }}
        />
      )}
      <InsufficientBalanceModal
        {...getTestId(
          'InsufficientBalanceModal.d06eb367-cb60-4886-bb19-e1aeeff6d055'
        )}
        modalRef={balanceModalRef}
        maxHeight={470}
        description={t('FamilyWallets.NoBalance.Description', {
          num: Number(remainingBalance).toFixed(2),
        })}
        onPressEdit={() => {
          balanceModalRef.current?.close();
        }}
        onPressAddMoney={async () => {
          balanceModalRef.current?.close();
          DeviceEventEmitter.emit('shouldOpenRequestMoney');
          await navigation.goBack();
          navigation.navigate('TopUpRoutes');
        }}
        primartButtonTitle={t('EditAmount.Button')}
      />
      <DirectTopUPSlider
        {...getTestId('DirectTopUPSlider.bbcec341-dfb4-4891-8ed0-d0d6db5377fa')}
        refreshAction={() => {}}
        onClose={() => {
          if (route.params?.contact) {
            navigation.goBack();
          }
        }}
        member={memberAccount}
        ref={topUpRefSlider}
      />
    </View>
  );
};
