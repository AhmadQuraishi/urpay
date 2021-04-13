// @flow
import * as React from 'react';
import {View} from 'react-native';
import {CardsSlider} from '../../components/Cards.Slider';
import {Card_Main_Container} from '../../components/Card.Main.Container';
import Button from '../../components/Button';

type Props = {};
export const Dashboard_Accounts = (props: Props) => {


    const cardContent = (index: number) => {
        return (
            <View style={{
                width: '100%',
                alignItems: 'center',
                justifyContent: 'center',
            }}>
                <View style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                }}>
                    <Button label={'Add Money'} icon={'ArrowDownWithLine'} action={() => {
                    }} type={'primary'} style={{width: '45%'}}/>
                    <Button label={'Send Money'} icon={'ArrowUpWithLine'} action={() => {
                    }} type={'primary'} style={{width: '45%'}}/>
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
