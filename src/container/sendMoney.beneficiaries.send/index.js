// @flow
import * as React from 'react';
import {View} from 'react-native';
import {TransferProcess} from '../../components/TransferProcess';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from '../../routes/RoutesList';

type Props = {
    onClose: ()=>void,
    iban: string,
    fullName: string,
    relationShip: string,
    bankCode: string,
    bankName: string,
};
export const Beneficiary_Send = (props: Props) => {
    const navigation = useNavigation();

    const closeTxn = () => {
        props.onClose();
    };
    return (
        <TransferProcess transferType={'toBeneficiary'}
                         amount={null}
                         sendTo={{
                             iban: props.iban,
                             fullName: props.fullName,
                             relationShip: props.relationShip,
                             bankCode: props.bankCode,
                             bankName: props.bankName,
                         }}
                         close={closeTxn}/>
    );
};
