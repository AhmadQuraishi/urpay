import React from 'react';
import {View, TouchableOpacity,Text} from 'react-native';
import style from './style';

type Props = {
    style?: *,
    onPress: ()=>void,
}

const CardNew = (props: Props) => {
    const {style: customStyle} = props;


        return (
            <TouchableOpacity  onPress={()=>{}}>
               <View style={style.card}>
<View style={style.icon}>

</View>
                   <View style={style.sim}>

                   </View>
                   <View style={style.visa}>

                   </View>
               </View>
            </TouchableOpacity>
        );


};


export default CardNew;
