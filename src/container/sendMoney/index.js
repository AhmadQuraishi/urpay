// @flow
import * as React from 'react';
import {View, Keyboard, Modal} from 'react-native';
import API from '../../api';
import Pages_ContactsList from '../../components/Pages.ContactsList';
import {TransferProcess_EnterAmt} from '../../components/TransferProcess/enterAmt';
import {TransferProcess} from '../../components/TransferProcess';
import type {TransferTypes} from '../../components/TransferProcess';
import type {BeneficiaryDetails} from '../../api/beneficiaries.types';

type Props = {};
export const SendMoney = (props: Props) => {
    const [showEnterAmount, setShowEnterAmount] = React.useState(false);
    const selectedContactDetails = React.useRef<{ id: string, mobile: string } | BeneficiaryDetails>({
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
        setShowEnterAmount(true);
    }, []);


    const closeTransferProcess = (isFinished) => {
        setShowEnterAmount(false);
        if (isFinished) {
            props.navigation.reset({index: 0, routes: [{name: 'Dashboard'}]});
        }
    };

    const getTxnType = (txnDetails): TransferTypes => {
        if ([API.CONSTANTS.BENEFICIARIES_TYPE.LOCAL, API.CONSTANTS.BENEFICIARIES_TYPE.INTERNATIONAL].indexOf(txnDetails.type) > -1) {
            return 'toBeneficiary';
        } else {
            return 'toMobile';
        }
    };

    /**
     * Get send to details based on the request
     * @param txnDetails
     * @returns {string|*|{bankCode: string, iban: string, fullName: string, bankName: string, relationShip: string}}
     */
    const getSendToDetails = (txnDetails: { id: string, mobile: string } | BeneficiaryDetails) => {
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
            console.log('III: ', txnDetails);
            return ({
                id: txnDetails.id,
                type: txnDetails.type,
            });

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
        </>
    );
};
