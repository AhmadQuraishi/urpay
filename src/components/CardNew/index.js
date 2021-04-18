import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import Text from '../Text';
import style from './style';

type Props = {
    style?: *,
    onPress: ()=>void,
    cardNum:string,
    expireyDate:string
}

const CardNew = (props: Props) => {
    const {style: customStyle} = props;
    const date = (val) => {

        if (props.expireyDate) {
            let date = new Date(props.expireyDate);
            let mm = date.getMonth() + 1;
            let yyyy = date.getFullYear().toString();

            if (mm < 10) {
                mm = "0" + mm;
            }

            return mm + "/" + yyyy.substring(2, 4);
        }


    };

        return (
            <TouchableOpacity  onPress={()=>{}}>
               <View style={style.card}>
{/*<View style={style.icon}>*/}

{/*</View>*/}
{/*                   <View style={style.sim}>*/}

{/*                   </View>*/}
{/*                   <View style={style.visa}>*/}

{/*                   </View>*/}
                   <View style={style.cardNumberContainer}>
                   <Text size={8} weight={'bold'} style={style.cardNumber}>
                       {
                           props.cardNum.split('').map((num, index) => {

                               if ((index + 1) % 4 === 0) {
                                   return num + ' '+"\n"

                               }
                               return num;
                           })
                       }
                   </Text>
                   </View>
                   <View style={style.dateContainer}>
                       <View>
                           <Text size={0.02} weight={"bold"} style={style.expires}>
                               {"EXPIRES"}
                           </Text>
                           <Text size={0.2} weight={"bold"} style={style.expires}>
                               {"END OF"}
                           </Text
                           ></View>
                       <View>

                       </View>
                       <Text size={4} weight={"bold"} style={style.expires}>
                           {props.expireyDate ? <>{date()}</> : null}
                       </Text>
                   </View>
               </View>
            </TouchableOpacity>
        );


};


export default CardNew;
