// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import style from './cardSelection.input.style';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import Icon from '../../components/Icons';
import {Util} from '../../util';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import type {Topup_CardsContextType} from './index.type';
import {Topup_CardsContext} from './index';

type Props = {};
export const _CardSelectionInput = (props: Props): * => {
    const TopupCardsContextState: Topup_CardsContextType = React.useContext(Topup_CardsContext);
    const [isOpen, setIsOpen] = React.useState(false);
    const [cardsList, setCardsList] = React.useState<null | { id: string, label: string, icon: string, iconColor: string }[]>(null);

    React.useEffect(() => {

    }, []);

    const getCardsList = async () => {
        try {

        } catch (e) {

        }
    };

    const toggleOpen = () => {
        Util.Functions.LayoutAnimation('easeInEaseOut');
        setIsOpen(!isOpen);
    };

    const addNewCard = () => {
        Util.Functions.LayoutAnimation('easeInEaseOut');
        console.log('ADDD');
        TopupCardsContextState.cardManage.setCardPage('addNewCard');
    };


    return (
        <View style={style.mainContainer}>
            <TouchableOpacity style={style.cardSelectionField} onPress={toggleOpen}>
                <Text size={4} weight={'bold'} color={AppStyles.base_color_1}>
                    {
                        cardsList === null ? <ActivityIndicator color={AppStyles.primary_color_3} size={'small'}/> :
                            'Please select'
                    }
                </Text>
                <Icon name={'DownArrow'} width={20} height={20} fill={AppStyles.primary_color_3}/>
            </TouchableOpacity>
            {
                isOpen === true &&
                <View>
                    <TouchableOpacity onPress={addNewCard} style={style.row}>
                        <Text size={4} weight={'regular'} color={AppStyles.base_color_1}>
                            Add new card
                        </Text>
                        <View style={style.row}>
                            <Icon name={'Visa'} width={25} height={25} fill={AppStyles.primary_color_2}
                                  style={style.icon}/>
                            <Icon name={'Mastercard'} width={25} height={25}
                                  style={style.icon}/>
                            <Icon name={'MADA'} width={25} height={25} fill={'#000'} style={style.icon}/>
                        </View>
                    </TouchableOpacity>
                    {
                        cardsList === null ? <ActivityIndicator size={'small'} color={AppStyles.primary_color_3}/>
                            :
                            cardsList.map((card) => (
                                <TouchableOpacity onPress={setSelectedCard} style={style.row}>
                                    <Text size={4} weight={'regular'} color={AppStyles.base_color_1}>
                                        {card.label}
                                    </Text>
                                    <View style={style.row}>
                                        <Icon name={card.icon} width={30} height={30} fill={card.iconColor || '#000'}
                                              style={style.icon}/>
                                    </View>
                                </TouchableOpacity>
                            ))
                    }

                </View>
            }
        </View>
    );
};
