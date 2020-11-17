// @flow
import * as React from 'react';
import {View} from 'react-native';
import Pages_TopUp from "../../components/Pages.Topup";
import {PaymentProcess} from "../../components/PaymentProcess";


type Props = {};
export const Topup_EnterAmount_V2 = (props: Props) => {
    const [amount, setAmount] = React.useState(0);

    const setAmountAction = React.useCallback((value) => {
        setAmount(value);
    }, []);
    return (
        <View style={{flex: 1}}>
            <Pages_TopUp max={30} balacne={30} remaning={200} action={setAmountAction}/>
            <PaymentProcess/>
        </View>
    );
};
