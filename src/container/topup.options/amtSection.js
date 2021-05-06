// @flow
import * as React from 'react';
import {View} from 'react-native';
import _ from 'lodash';
import style from './amtSection.style';
import InputField from '../../components/inputFields/TextInputField';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import Icon from '../../components/Icons';
import KeyboardAvoidingView from '../../components/KeyboardAvoidingView';
import {GradientContainer} from '../../components/GradientContainer';
import type {TopupOptionsContextType} from './index.type';
import {useContext} from 'react';
import {TopupOptionsContext} from './index';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useSelector} from 'react-redux';
import {Util} from '../../util';

type Props = {};
export const TopupOptions_AmountSection = (props: Props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const TopupOptionsContextState: TopupOptionsContextType = useContext(TopupOptionsContext);
    const [isFocused, setIsFocused] = React.useState(false);

    const onInputChange = (value) => {
        TopupOptionsContextState.setEnteredAmt(value);
    };

    const onInputFocus = () => {
        setIsFocused(true);
    };

    const onInputBlur = () => {
        setIsFocused(false);
    };

    const getLimit = () => {
        const groupDetails = _.find(reduxState.UserDetails.tierDetails.allowedTransactionGroups, {transactionGroupCode: 'TOP_UP'});
        return (Util.Functions.MoneyFormat(groupDetails.incomingMonthlyLimit));
    };

    getLimit();
    return (
        <View style={{alignItems: 'center'}}>
            <View style={[style.inputFieldContainer, isFocused ? style.focusedInput : null]}>
                <InputField placeholder={'0.00'} type={'number'} returnKeyType={'done'} onFocus={onInputFocus}
                            onFocusOut={onInputBlur}
                            keyboardType={'numeric'}
                            onChange={onInputChange}
                            inputFieldStyle={style.inputField}/>
                <Text size={5} weight={'light'} color={AppStyles.base_color_4} style={style.currencyLabel}>
                    SAR
                </Text>
            </View>
            <Text size={2} weight={'light'} color={AppStyles.base_color_4} style={style.limitText}>
                Overall top up limit:
                <Text size={2} weight={'bold'} color={AppStyles.base_color_4}>
                    {getLimit()}
                </Text>
            </Text>
        </View>
    );
};
