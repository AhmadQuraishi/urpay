// @flow
import * as React from 'react';
import {View, Keyboard, Modal} from 'react-native';
import API from '../../api';
import Pages_ContactsList from '../../components/Pages.ContactsList';
import {TransferProcess_EnterAmt} from '../../components/TransferProcess/enterAmt';
import {TransferProcess} from '../../components/TransferProcess';
import type {TransferTypes} from '../../components/TransferProcess';
import type {BeneficiaryDetails, GetBeneficiaryDetailsResType} from '../../api/beneficiaries.types';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Loader} from '../../components/Loader';
import {Util} from '../../util';
import {useDispatch, useSelector} from 'react-redux';

type Props = {};
export const SendMoney = (props: Props) => {
    const dispatch = useDispatch();
    const reduxState = useSelector(state => state);
    const [showEnterAmount, setShowEnterAmount] = React.useState(false);
    const [loading, setLoader] = React.useState(false);
    const selectedContactDetails = React.useRef<{ id: string, mobile: string } | GetBeneficiaryDetailsResType>({
        id: null,
        mobile: null,
    });

    React.useEffect(() => {
        //todo clear input field
        // props.navigation.addListener('blur',()=>{
        // })

    }, []);

    const onPageClose = React.useCallback(() => {
        props.navigation.reset({index: 0, routes: [{name: 'Dashboard'}]});
    }, []);

    const onContactSelected = React.useCallback((contactDetails) => {
        selectedContactDetails.current = contactDetails;

        console.log('CONTACT: ', contactDetails);
        if (contactDetails.type === API.CONSTANTS.BENEFICIARIES_TYPE.INTERNATIONAL) {
            //get benef. details
            getBeneficiaryDetails(contactDetails.id);
        } else {
            setShowEnterAmount(true);
        }
    }, []);


    const closeTransferProcess = (isFinished) => {
        setShowEnterAmount(false);
        if (isFinished) {
            props.navigation.reset({index: 0, routes: [{name: 'Dashboard'}]});
        }
    };

    const getTxnType = (txnDetails): TransferTypes => {
        if (API.CONSTANTS.BENEFICIARIES_TYPE.LOCAL === txnDetails.type) {
            return 'toBeneficiary';
        } else if (API.CONSTANTS.BENEFICIARIES_TYPE.INTERNATIONAL === txnDetails.type) {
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
            var response = await API.API_Calls.Beneficiaries.getBeneficiaryDetails({beneficiaryId: beneficiaryId});
            console.log('RESPO: ', response);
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
            const validateResponse = await API.API_Calls.MoneyGram.validateMoneyGramTransfer({
                beneficiaryId: beneficiaryId,
                sourceWalletNumber: reduxState.UserDetails.wallets[0].id,
                sourceConsumerId: reduxState.UserDetails.consumerId,
                deliveryOption: response.body.deliveryOption,
                sendAmount: parseFloat('1000'),
                sendCurrency: 'SAR',
                senderIntendedUseOfMGIServices: Util.Constants.MONEY_GRAM_INTENDED_USE[0].value,
                transactionRequestType: Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM,
                receiveCountry: response.body.countryCode,
                receiveCurrency: response.body.currency,
                receiverFirstName: response.body.firstName,
                receiverLastName: response.body.lastName,
                receiverPhoneCountryCode: '966',
                purposeOfTransaction: Util.Constants.MONEY_GRAM_PURPOSE_OF_TRANSFER[0].value,
                accountNumber: response.body.iban,
                receiveAgentID: response.body.agentId,
                receiverDynamicFields: {keyValuePair: response.body.dynamicFields},
            });
            setLoader(false);
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                return;
            }

            console.log('RESU: ', validateResponse.body);
            selectedContactDetails.current = {
                ...response.body,
                _exchangeRate: parseFloat(validateResponse.body.feeInfo.exchangeRateApplied),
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
    const getSendToDetails = (txnDetails: { id: string, mobile: string } | GetBeneficiaryDetailsResType) => {
        if (txnDetails.type === API.CONSTANTS.BENEFICIARIES_TYPE.LOCAL) {
            return ({
                id: txnDetails.id,
                iban: txnDetails.iban,
                bankName: txnDetails.bankName,
                bankCode: txnDetails.bankCode,
                fullName: txnDetails.accountHolderName,
                relationShip: txnDetails.relationship,
                type: txnDetails.type,
            });
        } else if (txnDetails.type === API.CONSTANTS.BENEFICIARIES_TYPE.INTERNATIONAL) {
            return (txnDetails);
        } else {
            return txnDetails.mobile;
        }
    };

    return (
        <>
            <Pages_ContactsList onClose={onPageClose} onContactSelect={onContactSelected}
                                navigation={props.navigation} type={'sendMoney'}/>
            {
                showEnterAmount &&
                <TransferProcess transferType={getTxnType(selectedContactDetails.current)}
                                 amount={null}
                                 sendTo={getSendToDetails(selectedContactDetails.current)}
                                 close={closeTransferProcess}/>
            }
            <Loader visible={loading}/>
        </>
    );
};
