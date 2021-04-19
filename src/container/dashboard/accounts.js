// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './accounts.style';
import {CardsSlider} from '../../components/Cards.Slider';
import {Card_Main_Container} from '../../components/Card.Main.Container';
import Button from '../../components/Button';

type Props = {
    topupRef: *,
};
export const Dashboard_Accounts = (props: Props) => {


    const addMoney = () => {
        props.topupRef.current.open();
    };

    const cardContent = (index: number) => {
        return (
            <View style={style.cardContent}>
                <View style={style.cardContentContainer}>
                    <Button label={'Add Money'} icon={'ArrowDownWithLine'} action={addMoney} type={'primary'} style={{width: '49%'}}/>
                    <Button label={'Send Money'} icon={'ArrowUpWithLine'} action={() => {
                    }} type={'primary'} style={{width: '49%'}}/>
                </View>
            </View>
        );
    };

    const cardListContainer = () => {
        return (
            <Card_Main_Container style={{width: '100%', height: '100%'}} leftTitleBottom={'100.00'}
                                 leftTitleBottomExt={'SAR'} leftTitleTop={'Khaled Jabari'}
                                 rightTitleTop={'Testing'}/>
        );
    };

    return (
        <View>
            <CardsSlider style={{marginTop: 20}} cardHeight={120} cardsList={[
                {id: 1, component: cardListContainer},
                {id: 2, component: cardListContainer},
                {id: 3, component: cardListContainer},
                {id: 4, component: cardListContainer},
            ]}
                         contentList={[cardContent, cardContent, cardContent, cardContent]}/>
        </View>
    );
};
