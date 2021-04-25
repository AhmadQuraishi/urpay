// @flow
import * as React from "react";
import {View, Image, TouchableOpacity} from "react-native";
import Text from "../../components/Text";
import { useTranslation } from "react-i18next";
//import Icon from "../../components/Icons";
import { Util } from "../../util";
import Switcher from "../../components/inputFields/Switcher";
import Card from "../../components/Card";
import { AppStyles } from "../../App.style";
import Icon from "../../components/Icons";
import {PrivateRoutes} from "../../routes/RoutesList";


type Props = {
    vPan:string,

};

export const Cards_Actions = (props: Props) => {
    const { t } = useTranslation();
    const { height, width } = Util.Functions.GetDeviceDimensions();


    const reorderCard=()=>{
        dispatch(SetComingSoon(true));
        return;
    }
    const cardSecurity=()=>{
        props.navigation.push(PrivateRoutes.CARDS.CARD_SECURITY,{
            vPan: props.vPan,
        });
    }
    const limits=()=>{
        dispatch(SetComingSoon(true));
        return;
    }
    const changePin=()=>{
        props.navigation.push(PrivateRoutes.CARDS.CHANGE_PIN_OTP,{
            vPan: props.vPan,
        });
    }
    const cardBenefits=()=>{
        dispatch(SetComingSoon(true));
        return;
    }
    const lostCard=()=>{

    }
    const action = [{label:"Reorder Card ",action:reorderCard},{label:"Card Security",action:cardSecurity},
        {label:"Change PIN",action:changePin},{label:"Limits",action:limits},
        {label:"Cards Benefits",action:cardBenefits},{label:"Lost Card Procedure",action:lostCard},
    ]
    return (
        <View style={{marginHorizontal:5,margin:5,padding:5,}}>
            {action.map((att)=>{

               return <TouchableOpacity onPress={att.action}><Card  style={{marginBottom:10,paddingVertical:20,paddingHorizontal:10,
                   flexDirection:"row",
                    justifyContent:"space-between",alignItems:"center",}}>
                    <View >
                        <Text size={6} type={'label'} style={{color:AppStyles.supporting_color_4}}>{att.label}</Text>
                    </View>

                    <Icon name={'RightArrow'} width={20} height={20}
                          fill={AppStyles.primary_color_3}/>
                </Card></TouchableOpacity>



            })}

        </View>
    );
};
