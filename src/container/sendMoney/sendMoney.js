// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View, Modal, TouchableOpacity} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';

import Pages_ContactsList from '../../components/Pages.ContactsList';
import {TransferProcess} from '../../components/TransferProcess';
import {Loader} from '../../components/Loader';
import CustomToast from '../../components/customToast';
import {BlurContainer} from '../../components/BlurContainer';
import type {TransferProcessType} from '../../components/TransferProcess';
import type {GetBeneficiaryDetailsResType} from '../../api/beneficiaries.types';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};
export const SendMoney = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const userWallets = useSelector(getUserWallets);

  const [isOpen, setIsOpen] = React.useState(false);
  const [selectedTopupOption, setSelectedTopupOption] = React.useState(null);
  const [enteredAmt, setEnteredAmt] = React.useState(0);
  const paddingHorizontal = React.useRef(10).current;
  const [leftButton, setLeftButton] = React.useState('close');
  const {navigation} = props;

  const dispatch = useDispatch();
  const [showEnterAmount, setShowEnterAmount] = React.useState(false);
  const [loading, setLoader] = React.useState(false);
  const {contactType} = navigation;
  const selectedContactDetails = React.useRef<
    {id: string, mobile: string} | GetBeneficiaryDetailsResType,
  >({
    id: null,
    mobile: null,
  });
  React.useEffect(() => {
    //todo clear input field
    // props.navigation.addListener('blur',()=>{
    // })
  }, []);

  const onPageClose = React.useCallback(() => {
    props.navigation.goBack();
    // props.navigation.reset({index: 0, routes: [{name: PrivateRoutes.DASHBOARD.DASHBOARD}]});
  }, []);

  const onContactSelected = React.useCallback((contactDetails) => {
    selectedContactDetails.current = contactDetails;

    if (
      contactDetails.type === API.CONSTANTS.BENEFICIARIES_TYPE.INTERNATIONAL
    ) {
      //get benef. details
      getBeneficiaryDetails(contactDetails.id);
    } else {
      setShowEnterAmount(true);
    }
  }, []);

  const closeTransferProcess = (isFinished) => {
    setShowEnterAmount(false);
    if (isFinished) {
      props.navigation.reset({
        index: 0,
        routes: [{name: PrivateRoutes.DASHBOARD.DASHBOARD}],
      });
    }
  };

  const getTxnType = (txnDetails): TransferProcessType => {
    if (API.CONSTANTS.BENEFICIARIES_TYPE.LOCAL === txnDetails.type) {
      return 'toBeneficiary';
    } else if (
      API.CONSTANTS.BENEFICIARIES_TYPE.INTERNATIONAL === txnDetails.type
    ) {
      return 'internationalBenef';
    } else {
      return 'toMobile';
    }
  };

  /**
   * Get beneficiary details incase of international
   * @param beneficiaryId
   * @returns {Promise<void>}
   */
  const getBeneficiaryDetails = async (beneficiaryId: string) => {
    try {
      setLoader(true);
      var response = await API.API_Calls.Beneficiaries.getBeneficiaryDetails({
        beneficiaryId: beneficiaryId,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
    } catch (e) {
      setLoader(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      props.close();
      return;
    }

    try {
      const validateResponse = await API.API_Calls.MoneyGram.feesInquiry({
        // beneficiaryId: beneficiaryId,
        // sourceConsumerId: reduxState.UserDetails.consumerId,
        deliveryOption: response.body.deliveryOption,
        sendAmount: parseFloat('1'),
        sendCurrency: 'SAR',
        // senderIntendedUseOfMGIServices:
        //   Util.Constants.MONEY_GRAM_INTENDED_USE[0].value,
        // transactionRequestType:
        //   Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM,
        receiveCountry: response.body.countryCode,
        receiveCurrency: response.body.currency,
        // receiverFirstName: response.body.firstName,
        // receiverLastName: response.body.lastName,
        // receiverPhoneNumber: response.body.mobile,
        // receiverPhoneCountryCode: '966',
        // purposeOfTransaction:
        //   Util.Constants.MONEY_GRAM_PURPOSE_OF_TRANSFER[0].value,
        // accountNumber: response.body.iban,
        // receiveAgentID: response.body.agentId,
        // receiverDynamicFields: {
        //   keyValuePair: response.body.dynamicFields.map((x) => {
        //     if (response.body.countryCode === 'GHA' && x.BANKNAME) {
        //       const bankName = x.BANKNAME.split('-')[0];
        //       return {BANKNAME: bankName};
        //     } else {
        //       return x;
        //     }
        //   }),
        // },
      });
      setLoader(false);
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      selectedContactDetails.current = {
        ...response.body,
        _exchangeRate: parseFloat(
          validateResponse.body.feeInfo[0].validExchangeRate
        ),
      };
      setShowEnterAmount(true);
    } catch (e) {
      setLoader(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      props.close();
    }
  };

  /**
   * Get send to details based on the request
   * @param txnDetails
   * @returns {string|*|{bankCode: string, iban: string, fullName: string, bankName: string, relationShip: string}}
   */
  const getSendToDetails = (
    txnDetails: {id: string, mobile: string} | GetBeneficiaryDetailsResType
  ) => {
    if (txnDetails.type === API.CONSTANTS.BENEFICIARIES_TYPE.LOCAL) {
      return {
        id: txnDetails.id,
        iban: txnDetails.iban,
        bankName: txnDetails.bankName,
        bankCode: txnDetails.bankCode,
        fullName: txnDetails.accountHolderName,
        relationShip: txnDetails.relationship,
        type: txnDetails.type,
      };
    } else if (
      txnDetails.type === API.CONSTANTS.BENEFICIARIES_TYPE.INTERNATIONAL
    ) {
      return txnDetails;
    } else {
      return txnDetails.mobile;
    }
  };

  const open = () => {
    setIsOpen(true);
  };
  const close = async () => {
    //clear data before close
    setSelectedTopupOption(null);
    setEnteredAmt(0);
    enteredAmt.current = 0;

    Util.Functions.LayoutAnimation('easeInEaseOut');
    setIsOpen(false);

    try {
      await Util.SharedProcess.GetWalletDetails(userWallets[0].id);
    } catch (e) {
      //do nothing
    }
  };

  return (
    <>
      <Pages_ContactsList
        {...getTestId(
          'Pages_ContactsList.a61a2196-2be3-4494-b0cb-5981791f856a'
        )}
        route={props.route}
        onClose={onPageClose}
        onContactSelect={onContactSelected}
        navigation={props.navigation}
        type={'sendMoney'}
      />
      {showEnterAmount && (
        <TransferProcess
          {...getTestId('TransferProcess.396fb18d-0fd7-45dd-b498-0bc560a4b861')}
          transferType={getTxnType(selectedContactDetails.current)}
          amount={null}
          sendTo={getSendToDetails(selectedContactDetails.current)}
          close={closeTransferProcess}
        />
      )}
      <Loader
        {...getTestId('Loader.713ea291-04ec-44cd-9510-27380fc40eb9')}
        visible={loading}
      />

      {/*todo use our slider modal*/}
      <Modal
        {...getTestId('Modal.27eb47af-325b-46f1-90d8-ec04efa422c6')}
        visible={isOpen}
        transparent={true}
        animationType={'slide'}>
        <CustomToast isParent={false}>
          <BlurContainer
            blurAmount={1}
            type={'dark'}
            withBlure={true}
            style={{width: '100%', height: '100%', position: 'absolute'}}>
            <View
              {...getTestId('View.07dfd157-7b0f-4eb7-94a4-0901f54647a0')}
              style={{
                width: '100%',
                height: '100%',
                justifyContent: 'flex-end',
                backgroundColor: AppStylesV2.background_negative,
              }}>
              <TouchableOpacity
                {...getTestId(
                  'TouchableOpacity.af406ca9-3224-446e-9af2-b240e1f0ea12'
                )}
                style={{
                  width: '100%',
                  height: '100%',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                }}
                onPress={close}
              />
            </View>
          </BlurContainer>
        </CustomToast>
      </Modal>
    </>
  );
};
