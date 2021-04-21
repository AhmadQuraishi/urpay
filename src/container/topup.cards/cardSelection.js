// @flow
import * as React from 'react';
import {TouchableOpacity, View, Animated} from 'react-native';
import style from './cardSelection.style';
import Icon from '../../components/Icons';
import {Button_Icon} from '../../components/Button.Icon';
import {AppStyles} from '../../App.style';
import {Topup_CardsContext} from './index';
import type {Topup_CardsContextType} from './index.type';
import Button from '../../components/Button';
import {_CardSelectionInput} from './cardSelection.input';
import {_AddNewCard} from './cardSelection.add';
import Card from '../../components/Card';
import {Util} from '../../util';

type Props = {};
export const _CardSelection = (props: Props): * => {
    const TopupCardsContextState: Topup_CardsContextType = React.useContext(Topup_CardsContext);
    const [screenWidth, setScreenWidth] = React.useState(null);
    const [isAddNewCard, setIsAddNewCard] = React.useState(false);
    const animationRef = React.useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
        if (isAddNewCard === true) {
            Animated.timing(animationRef, {
                toValue: 1,
                duration: 250,
                useNativeDriver: true,
            }).start();
        } else {
            Animated.timing(animationRef, {
                toValue: 0,
                duration: 250,
                useNativeDriver: true,
            }).start();
        }
    }, [isAddNewCard]);

    const addNewCard = () => {
        Util.Functions.LayoutAnimation('easeInEaseOut');
        setIsAddNewCard(true);
    };

    const onLayout = ({nativeEvent}) => {
        console.log(nativeEvent.layout.width);
        setScreenWidth(nativeEvent.layout.width);
    };


    const onSubmit = () => {

    };
    return (
        <Animated.View onLayout={onLayout} style={{
            flexDirection: 'row',
            transform: [{translateX: animationRef.interpolate({inputRange: [0, 1], outputRange: [0, -screenWidth]})}],
        }}>
            {
                screenWidth === null ? null :
                    <>
                        <Card style={{width: screenWidth, padding: 10}}>
                            <View style={style.row}>
                                <View style={style.iconContainer}>
                                    <Icon name={'Visa'} width={30} height={30} fill={'blue'} style={style.icon}/>
                                    <Icon name={'Mastercard'} width={30} height={30} style={style.icon}/>
                                    <Icon name={'MADA'} width={30} height={30} fill={'#000'}/>
                                </View>
                                <Button_Icon icon={'Cancel'} color={AppStyles.primary_color_3} size={15}
                                             onPress={TopupCardsContextState.close}/>
                            </View>
                            <_CardSelectionInput addNewCardAction={addNewCard}/>
                            <Button label={'Next'} action={onSubmit} type={'primary'} style={style.submitButton}/>
                        </Card>
                        <Card style={{width: screenWidth}}>
                            {isAddNewCard && <_AddNewCard/>}
                        </Card>
                    </>
            }
        </Animated.View>
    );
};
