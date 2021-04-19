// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './amtSection.style';
import InputField from '../../components/inputFields/TextInputField';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import Icon from '../../components/Icons';
import KeyboardAvoidingView from '../../components/KeyboardAvoidingView';
import {GradientContainer} from '../../components/GradientContainer';

type Props = {};
export const TopupOptions_AmountSection = (props: Props) => {
    const [amt, setAmt] = React.useState('');
    const [isFocused, setIsFocused] = React.useState(false);

    const onInputChange = (value) => {
        setAmt(value);
    };

    const onInputFocus = () => {
        setIsFocused(true);
    };

    const onInputBlur = () => {
        setIsFocused(false);
    };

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
                Overall top up limit: <Text size={2} weight={'bold'} color={AppStyles.base_color_4}>250.00 SAR</Text>
            </Text>

        </View>
    );
};
