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
    contacts: { name: string, amt: number, currency: string }[]
};
export const Requests_BulkRequest_Confirmation = (props: Props) => {
    const onClose = (withClose) => {
        props.close(withClose);
    };

    return (
        <TransferProcess transferType={'splitBill'}
                         sendTo={{
                             billRef: props.billRef,
                             txnAmt: {value: props.totalAmt, currency: Util.Constants.CURRENCY},
                             merchantName: props.merchantName,
                             note: props.note,
                             purpose: props.purpose,
                             contactsList: props.contacts,
                         }}
                         amount={_.sumBy(props.contacts, (x) => (parseFloat(x.amt)))}
                         close={onClose}/>
    );
};
