// @flow
import React from 'react';
import {Text} from 'react-native'
import  Style from './style.scss'
import Sass from '../../../App.scss' 
 type props ={
    name?: string,
    text:string,
    style?:object,   
 }


const SText  = ({text,style,...props}) => <Text style={[Style["Stext"],style,Platform.OS === 'ios'?Sass.iosFont:Sass.androidFont]} >{text}</Text>;
SText.defaultProps = {
    name:"SText",
    text:"Secondry text",
    style:{}
};
 
export default SText