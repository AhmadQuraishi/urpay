// @flow
import * as React from 'react';
import {View} from 'react-native';
import _ from 'lodash';
import {TransferProcess} from '../../components/TransferProcess';
import {Util} from '../../util';

type Props = {
    billRef: string,
    totalAmt: number,
    merchantName: string,
    note: string,
    purpose: string,
    close: ()=>void,
    contacts: { ['mobile']: string }//it will be in this format {"+966508017385":15.23,....}

};
export const SplitBill_Confirmation = (props: Props) => {
    const getContactsDetails = () => {
        const contactsList = [];
        for (const contact in props.contacts) {
            contactsList.push({mobile: contact, amt: props.contacts[contact], currency: Util.Constants.CURRENCY});
        }
        return contactsList;
    };

    const myContributionAmt = () => {
        let total = 0;
        for (const mobile in props.contacts) {
            total += parseFloat(props.contacts[mobile]);
        }
        return (parseFloat(props.totalAmt) - total);
    };

    const onClose = () => {
        props.close();
    };

    return (
        <TransferProcess transferType={'splitBill'}
                         sendTo={{
                             billRef: props.billRef,
                             txnAmt: {value: props.totalAmt, currency: Util.Constants.CURRENCY},
                             myContributionAmt: myContributionAmt(),
                             merchantName: props.merchantName,
                             note: props.note,
                             purpose: props.purpose,
                             contactsList: getContactsDetails(),
                         }}
                         amount={_.sumBy(getContactsDetails(), (x) => (parseFloat(x.amt)))}
                         close={onClose}/>
    );
};
