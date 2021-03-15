// @flow
import * as React from 'react';
import {View, Animated} from 'react-native';
import _ from 'lodash';
import {Cards_MultipleCreditCardsSelection} from '../../components/Cards.MultipleCrediCardSelection';
import Text from '../../components/Text';
import {Util} from '../../util';

type Props = {
    selectedCardIndex:number,
    setSelectedCardIndex: (index: number)=>void,
};
export const Cards_SelectCard_CardsList = (props: Props) => {
    const [selectedIndex, setSelectedIndex] = React.useState(0);
    const titleAnimationRef = React.useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
        //do animation
    }, []);


    const getCardsList = () => {
        return (Util.Constants.CARDS_PRODUCTS_LIST[props.selectedCardIndex].themes.map(x => {
            return (
                {
                    id: x.id,
                    type: x.type,
                    name: '',
                }
            );
        }));
    };

    const getSelectedCardIndex = (id: string) => {
        const index = _.findIndex(Util.Constants.CARDS_PRODUCTS_LIST[props.selectedCardIndex].themes, {id: id});
        setSelectedIndex(index);
        props.setSelectedCardIndex(index);
    };

    return (
        <View>
            <Animated.View
                style={{flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginTop: 30}}>
                {/*<Text size={6} weight={'bold'}>{Util.Constants.CARDS_PRODUCTS_LIST[props.selectedCardIndex].themes[selectedIndex].title}</Text>*/}
            </Animated.View>
            <Cards_MultipleCreditCardsSelection setSelectedCardId={getSelectedCardIndex}
                                                style={{marginVertical: 10}}
                                                cardsList={getCardsList()}/>
        </View>
    );
};
