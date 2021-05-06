// @flow
import * as React from 'react';
import {View, Animated} from 'react-native';
import style from './style';
import Card from '../../components/Card';
import {_CardSelection} from './cardSelection';
import {Util} from '../../util';
import {TopupOptionsContext} from '../topup.options';
import type {TopupOptionsContextType} from '../topup.options/index.type';

type Props = {
    onClose: ()=>void,
};
export const Topup_CardsContext = React.createContext({});
export const Topup_Cards = (props: Props): * => {
    const widthRef=React.useRef(0)
    const topupOptionsContextState:TopupOptionsContextType = React.useContext(TopupOptionsContext)
    const [cardPage, setCardPage] = React.useState<null | 'addNewCard' | 'addNewCardConfirm' | 'addNewCardResult'>(null);
    const [validationData, setValidationData] = React.useState({fees: 0, vat: 0, total: 0});


    React.useEffect(() => {
        return (() => {
            setCardPage(null);
        });
    }, []);
    const onLayout = ({nativeEvent}) => {
        widthRef.current =nativeEvent.layout.width;
    };


    const updatePage = (page: null | 'addNewCard' | 'addNewCardConfirm' | 'addNewCardResult') => {
        console.log('----> Page Name', page);
        Util.Functions.LayoutAnimation('easeInEaseOut');
        setCardPage(page);
    };

    return (
        <View style={style.mainContainer}  onLayout={onLayout}>
            <Topup_CardsContext.Provider
                value={{
                    close: props.onClose,
                    cardManage: {cardPage, setCardPage: updatePage, validation: {validationData, setValidationData}},
                }}>
                <_CardSelection widthRef={widthRef.current}/>
            </Topup_CardsContext.Provider>
        </View>
    );
};
