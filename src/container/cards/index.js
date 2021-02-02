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

    const [animationListTransform, setAnimationListTransform] = React.useState([])
    const [animationListOpacity, setAnimationListOpacity] = React.useState([])
    const [parallelTransformAnimationList, setParallelTransformAnimationList] = React.useState([])
    const _opacityAnimationValue = React.useRef(new Animated.Value(0)).current;
    const _opacityAnimationValue2 = React.useRef(new Animated.Value(0)).current;
    const _opacityAnimationValue3 = React.useRef(new Animated.Value(0)).current;
    const _moveAnimationValue3 = React.useRef(new Animated.ValueXY({x: 0, y: 0})).current;
    const _backgroundAnimationValueHeader = React.useRef(new Animated.Value(1)).current;

    const cardsList = React.useRef([
        {type: 'VISA', cardNum: "5100 9252 1243 8804", userName: "Modhi Muhammad"},
        {type: 'MADA', cardNum: "5100 9252 1243 8804", userName: "Faisal Muhammad"},
        {type: 'MASTER', cardNum: "5100 9252 1243 8804", userName: "FAHAD Muhammad"},
        {type: 'MASTER', cardNum: "5100 9252 1243 8804", userName: "Khaled Muhammad"},
        {type: 'MASTER', cardNum: "5100 9252 1243 8804", userName: "Khaled Muhammad"}]
    ).current


    React.useEffect(() => {

        const transformArray = [];
        const opacityArray = [];
        const transformArray2 = [];
        const opacityArray2 = [];
        const xSize = 0;
        let ySize = 100;


        const parallelOpacityAnimationList = [];
        for (let x = 0; x < cardsList.length; x++) {
            // setAnimationListTransform(...animationListTransform,
            //     animationListTransform[x] = new Animated.Value({x: 0, y: 0}))
            // setAnimationListOpacity(...animationListOpacity,
            //     animationListOpacity[x] = new Animated.Value(0))
            transformArray.push( new Animated.ValueXY({x:0, y: 0}))

            //opacityArray[x] = new Animated.Value(0)
        }
        for (let x = 0; x < cardsList.length; x++) {
            transformArray2.push(
                Animated.timing(transformArray[x], {
                    toValue: {x: xSize, y: ySize},
                    duration: 1500,
                    useNativeDriver: false
                })
            )
            // transformArray[x] = Animated.timing(transformArray[x], {
            //     toValue: {x: xSize, y: ySize},
            //     duration: 1000,
            //     ustransformArrayeNativeDriver: false
            // })
            // opacityArray[x] = Animated.timing(opacityArray[x], {
            //     toValue: 1,
            //     duration: 1000,
            //     useNativeDriver: false
            // })

            // opacityArray.push(Animated.timing(opacityArray[x], {
            //     toValue: 1,
            //     duration: 1000,
            //     useNativeDriver: false
            // }))
            ySize = ySize + 175
        }
        setAnimationListTransform(transformArray)
        // setAnimationListOpacity(opacityArray)

        // Animated.parallel(animationListOpacity).start()
        // Animated.parallel(animationListTransform).start()
        // Animated.parallel(animationListOpacity).start()
      Animated.parallel(transformArray2).start()
       // Animated.parallel(animationListOpacity).start()
    }, []);


    const startInitialAnimation = () => {
       // Animated.parallel(animationListOpacity).start()
        //Animated.parallel(animationListTransform).start()
    }


    const goBack = () => {
        props.navigation.reset({index: 0, routes: [{name: 'Dashboard'}]})
        // props.navigation.goBack();
    }

    const moveCard = (index) => {
        const transformArray = [];
        console.log(index)
        for (let x = 0; x < cardsList.length; x++) {

            Animated.timing(animationListTransform[index], {
                toValue: {x: 0, y: 0},
                duration: 1500,
                useNativeDriver: false
            })


        }
    }


    return (


        <View style={style.mainContainer}>
            {/*<Animated.View style={{*/}
            {/*    backgroundColor: _backgroundAnimationValueHeader,*/}
            {/*}} key={1}>*/}
            <AppHeader headerText={t('general.urPaycards')} leftIcon={{icon: 'Back', action: goBack}}
                       rightIcon={[{icon: t('general.Benefits'), action: goBack, type: 'text'}]}
            />
            {/*</Animated.View>*/}
            <View style={style.cardContainer}>
                <ScrollView contentContainerStyle={{height:230 *cardsList.length }}>
                {

                    animationListTransform.map((card, index) => {
                        console.log(card)
                        const cardInfo = cardsList[index];
                        return (
                            <TouchableOpacity onPress={() => moveCard(index)} >
                                <Animated.View style={{
                                    // opacity: animationListOpacity[index],
                                transform: card.getTranslateTransform()
                                }} key={index}>
                                    <Cards_CreditCard type={cardInfo.type} cardNum={cardInfo.cardNum} userName={cardInfo.userName}
                                                      style={style.cards} key={index}/>
                                </Animated.View>
                            </TouchableOpacity>
                        )
                    })
                }
                </ScrollView>
                {/* <Animated.View style={{*/}
                {/*    opacity: _opacityAnimationValue,*/}
                {/*    transform: _moveAnimationValue.getTranslateTransform()*/}
                {/* }} key={0}>*/}
                {/*   <Cards_CreditCard type={'VISA'} cardNum={"5100 9252 1243 8804"} userName={"Faisal Muhammad"}*/}
                {/*                      style={style.cards}/>*/}
                {/*</Animated.View>*/}
                {/* <Animated.View style={{*/}
                {/*   opacity: _opacityAnimationValue2,*/}
                {/*    transform: _moveAnimationValue2.getTranslateTransform()*/}
                {/*}} key={1}>*/}
                {/*    <Cards_CreditCard type={'VISA'} cardNum={"5100 9252 1243 8804"} userName={"Modhi Muhammad"}*/}
                {/*                   style={style.cards}/>*/}
                {/* </Animated.View>*/}
                {/*<TouchableOpacity onPress={moveBall}>*/}
                {/*   <Animated.View style={{*/}
                {/*        opacity: _opacityAnimationValue3,*/}
                {/*         transform: _moveAnimationValue3.getTranslateTransform()*/}
                {/*    }} key={1}>*/}
                {/*        <Cards_CreditCard type={'VISA'} cardNum={"5100 9252 1243 8804"} userName={"Fahad Muhammad"}*/}
                {/*                           style={style.cards}/>*/}
                {/*     </Animated.View>*/}
                {/*</TouchableOpacity>*/}

            </View>
            <View style={style.addButton}><AddCardButton title={"Add New Card"} onPress={goBack}/></View>
        </View>


    );
};



