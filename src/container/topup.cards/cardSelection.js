// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import style from './cardSelection.style';
import Icon from '../../components/Icons';
import {Button_Icon} from '../../components/Button.Icon';
import {AppStyles} from '../../App.style';
import {Topup_CardsContext} from './index';
import type {Topup_CardsContextType} from './index.type';
import Text from '../../components/Text';
import Button from '../../components/Button';
import {_CardSelectionInput} from './cardSelection.input';

type Props = {};
export const _CardSelection = (props: Props): * => {
    const TopupCardsContextState: Topup_CardsContextType = React.useContext(Topup_CardsContext);

    const onSubmit = () => {

    };
    return (
        <View>
            <View style={style.row}>
                <View style={style.iconContainer}>
                    <Icon name={'Visa'} width={30} height={30} fill={'blue'} style={style.icon}/>
                    <Icon name={'Mastercard'} width={30} height={30} style={style.icon}/>
                    <Icon name={'MADA'} width={30} height={30} fill={'#000'}/>
                </View>
                <Button_Icon icon={'Cancel'} color={AppStyles.primary_color_3} size={15}
                             onPress={TopupCardsContextState.close}/>
            </View>
            <_CardSelectionInput/>
            <Button label={'Next'} action={onSubmit} type={'primary'} style={style.submitButton}/>
        </View>
    );
};
