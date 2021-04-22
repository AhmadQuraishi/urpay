// @flow
import * as React from 'react';
import {View, Animated} from 'react-native';
import style from './style';
import Card from '../../components/Card';
import {_CardSelection} from './cardSelection';

type Props = {
    onClose: ()=>void,
};
export const Topup_CardsContext = React.createContext({});
export const Topup_Cards = (props: Props): * => {
    const [cardPage, setCardPage] = React.useState<'addNewCard' | 'addNewCardConfirm' | 'addNewCardResult'>(null);
    const [validationData, setValidationData] = React.useState({fees: 0, vat: 0, total: 0});


    return (
        <View style={style.mainContainer}>
            <Topup_CardsContext.Provider
                value={{
                    close: props.onClose,
                    cardManage: {cardPage, setCardPage, validation: {validationData, setValidationData}},
                }}>
                <_CardSelection/>
            </Topup_CardsContext.Provider>
        </View>
    );
};
