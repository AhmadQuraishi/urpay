// @flow
import * as React from 'react';
import {Text, StyleSheet, View, ScrollView, Animated, TouchableOpacity, Dimensions} from "react-native";
import {useTranslation} from "react-i18next";
import {AppHeader} from "../../components/AppHeader";
import {Cards_CreditCard} from "../../components/Cards.CreditCard"
import {AddCardButton} from "../../components/AddCardButton";
import style from "./style";

type Props = {};

export const Cards = (props: Props) => {
    const {t} = useTranslation();
    const {height, width} = Dimensions.get('window');
    const [disabled,setDisabled]=React.useState(false)
    const [animationListTransform, setAnimationListTransform] = React.useState([])
    const [animationListOpacity, setAnimationListOpacity] = React.useState([])

    const scrollRef = React.useRef();
    const cardsList = React.useRef([
        {type: 'VISA', cardNum: "5100 9252 1243 1111", userName: "Modhi Muhammad"},
        {type: 'MADA', cardNum: "5100 9252 1243 2222", userName: "Faisal Muhammad"},
        {type: 'MASTER', cardNum: "5100 9252 1243 3333", userName: "FAHAD Muhammad"},
        {type: 'MASTER', cardNum: "5100 9252 1243 4444", userName: "Khaled Muhammad"},
        {type: 'MASTER', cardNum: "5100 9252 1243 5555", userName: "Khaled Muhammad"}]
    ).current


    React.useEffect(() => {

        const transformArray = [];
        const opacityArray = [];
        const transformArray2 = [];
        const opacityArray2 = [];
        const xSize = 0;
        let ySize = 0;


        for (let x = 0; x < cardsList.length; x++) {

            transformArray.push( new Animated.ValueXY({x:0, y: 0}))
            opacityArray.push( new Animated.Value(0))
     }
        for (let x = 0; x < cardsList.length; x++) {
            transformArray2.push(
                Animated.spring(transformArray[x], {
                    toValue: {x: xSize, y: ySize},
                    // duration: 1500,
                    useNativeDriver: true
                }))
            opacityArray2.push(
                Animated.spring(opacityArray[x], {
                    toValue: 1,
                    // duration: 1000,
                    useNativeDriver: true
                }))

            ySize = ySize + 175
        }
        setAnimationListTransform(transformArray)
        setAnimationListOpacity(opacityArray)


      Animated.parallel(transformArray2).start()
       Animated.parallel(opacityArray2).start()
    }, []);





    const goBack = () => {
        props.navigation.reset({index: 0, routes: [{name: 'Dashboard'}]})
        // props.navigation.goBack();
    }

    const moveCard = (index) => {
        const transformArray = [];
        const opacityArray = [];
        console.log(index)
        for (let x = 0; x < cardsList.length; x++) {

            transformArray.push(Animated.spring(animationListTransform[index], {
                toValue: {x: 0, y: 0},
                // duration: 1500,
                useNativeDriver: true
            }))
            if( x !== index)
                opacityArray.push(Animated.spring(animationListOpacity[x], {
                toValue: 0,
                // duration: 1000,
                useNativeDriver: true
            }))
            Animated.parallel(transformArray).start()
            Animated.parallel(opacityArray).start()

        }
        scrollRef.current?.scrollTo({
            y: 0,
            animated: true,
        });
        setDisabled(true)
    }


    return (


        <View style={style.mainContainer}>

            <AppHeader headerText={t('general.urPaycards')} leftIcon={{icon: 'Back', action: goBack}}
                       rightIcon={[{icon: t('general.Benefits'), action: goBack, type: 'text'}]}
            />

            <View style={style.cardContainer}>
                <ScrollView contentContainerStyle={{height:230 *cardsList.length }} showsVerticalScrollIndicator={false}
                            ref={scrollRef}>
                {

                    animationListTransform.map((card, index) => {
                        console.log(card)
                        const cardInfo = cardsList[index];
                        return (
                            <TouchableOpacity onPress={() => moveCard(index)}  disabled={disabled}>
                                <Animated.View style={{
                                    opacity: animationListOpacity[index],
                                transform: card.getTranslateTransform()
                                }} key={index}>

                                    <Cards_CreditCard   type={cardInfo.type} cardNum={cardInfo.cardNum} userName={cardInfo.userName}
                                                      style={style.cards} key={index}/>

                                </Animated.View>
                            </TouchableOpacity>
                        )
                    })
                }
                </ScrollView>


            </View>
            <View style={style.addButton}><AddCardButton title={"Add New Card"} onPress={goBack}/></View>
        </View>


    );
};



