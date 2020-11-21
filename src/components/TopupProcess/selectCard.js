// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import style from "./style";
import Text from "../Text";
import {AppStyles} from "../../App.style";
import Icon from "../Icons";


type Props = {
    goBack: ()=>void,
    addCard: ()=>void,
};
export const TopupProcess_SelectCard = (props: Props) => {
    return (
        <View style={style.padding}>
            <View style={style.row}>
                <TouchableOpacity style={{flexDirection:'row', alignItems:'center'}} onPress={props.goBack}>
                    <Icon name={'Back'} width={10} height={10} fill={AppStyles.base_color_4}/>
                    <Text size={3} weight={'regular'} style={{marginLeft:5, color:AppStyles.base_color_4}}>Back</Text>
                </TouchableOpacity>
                <TouchableOpacity style={style.closeIconContainer} onPress={props.addCard}>
                    <Icon name={'Plus'} width={15} height={15} fill={AppStyles.primary_color_2}/>
                </TouchableOpacity>
            </View>
            <View style={style.row}>
                <View>
                    <Text size={5} weight={'regular'} style={{color: AppStyles.base_color_1, marginBottom: 5}}>
                        Ali Bashiti
                    </Text>
                    <Text size={3} weight={'light'} style={{color: AppStyles.base_color_5}}>
                        234 XXXX XXXX
                    </Text>
                </View>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Icon name={'Visa'} width={30} height={30} fill={'black'} style={{marginRight: 5}}/>
                    <Icon name={'RightArrow'} width={15} height={15} fill={'black'}/>
                </View>
            </View>
            <View style={style.row}>
                <View>
                    <Text size={5} weight={'regular'} style={{color: AppStyles.base_color_1, marginBottom: 5}}>
                        Ali Bashiti
                    </Text>
                    <Text size={3} weight={'light'} style={{color: AppStyles.base_color_5}}>
                        234 XXXX XXXX
                    </Text>
                </View>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Icon name={'Visa'} width={30} height={30} fill={'black'} style={{marginRight: 5}}/>
                    <Icon name={'RightArrow'} width={15} height={15} fill={'black'}/>
                </View>
            </View>
        </View>
    );
};
