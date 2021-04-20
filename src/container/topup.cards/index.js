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
    const animationRef = React.useRef(new Animated.Value(0)).current;
    const [isAddCardOpen, setIsAddCardOpen] = React.useState(false);


    return (
        <Card style={style.mainContainer}>
            <Topup_CardsContext.Provider
                value={{close: props.onClose, cardManage: {isAddCardOpen, setIsAddCardOpen}}}>
                <_CardSelection/>
            </Topup_CardsContext.Provider>
        </Card>
    );
};
