// @flow
import * as React from 'react';
import {ScrollView, View} from 'react-native';
import {AppHeader} from "../../components/AppHeader";
import style from "./style"
import Text from "../../components/Text";
import {useSelector} from "react-redux";
import {Util} from "../../util";
import {Amount} from "../../components/Amount";
import InputField from "../../components/inputFields/TextInputField";


type Props = {};
export const CreditCard = (props: Props) => {
    const {UserDetails} = useSelector(state => state);

    const goBack = React.useCallback(() => {
        props.navigation.goBack()
    }, []);
    return (
        <>
            <AppHeader headerText={'Credit Card'} leftIcon={{
                icon: 'Back', action: goBack
            }}/>
            <View style={style.mainContainer}>
                <ScrollView contentContainerStyle={style.contentContainer}>
                    <View style={style.cardOne}>
                        <View style={{alignItems:'flex-start'}}>
                            <Text style={style.smallText}>Balance</Text>
                            <Amount amount={Util.MoneyFormat(UserDetails.balance)} currencyStyle={style.currencyText}
                                    amountStyle={style.bigText} currency={'SAR'}/>
                        </View>
                        <View style={{alignItems:'flex-end'}}>
                            <Text style={style.smallText}>Remaining Monthly Limit</Text>
                            <Amount amount={Util.MoneyFormat("400")} currencyStyle={style.currencyText}
                                    amountStyle={style.bigText} currency={'SAR'}/>
                        </View>
                    </View>
                    <View style={style.cardTwo}>
                        <InputField placeholder={'0.00'} label={'Amount'}/>
                    </View>
                </ScrollView>
            </View>
        </>
    );
};
