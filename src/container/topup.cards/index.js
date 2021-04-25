// @flow
import * as React from 'react';
import {View, Animated} from 'react-native';
import style from './style';
import Card from '../../components/Card';
import {_CardSelection} from './cardSelection';
import {Util} from '../../util';

type Props = {
    onClose: ()=>void,
};
export const Topup_CardsContext = React.createContext({});
export const Topup_Cards = (props: Props): * => {
    const [cardPage, setCardPage] = React.useState<null | 'addNewCard' | 'addNewCardConfirm' | 'addNewCardResult'>(null);
    const [validationData, setValidationData] = React.useState({fees: 0, vat: 0, total: 0});

    React.useEffect(() => {
        return (() => {
            setCardPage(null);
        });
    }, []);


    const updatePage = (page: null | 'addNewCard' | 'addNewCardConfirm' | 'addNewCardResult') => {
        Util.Functions.LayoutAnimation('easeInEaseOut');
        setCardPage(page);
    };

    return (
        <View style={style.mainContainer}>
            <Topup_CardsContext.Provider
                value={{
                    close: props.onClose,
                    cardManage: {cardPage, setCardPage: updatePage, validation: {validationData, setValidationData}},
                }}>
                <_CardSelection/>
            </Topup_CardsContext.Provider>
        </View>
    );
};
