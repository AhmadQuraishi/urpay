import React from 'react';
import {Text} from 'react-native'
import  Style from './style.scss' 
import Sass from '../../../App.scss'
 type props ={
    name?: string,
    text:string,
    style?:object,   
 }


const LText  = ({text,style,...props}) => <Text style={[Style["text"],style,Platform.OS === 'ios'?Sass.iosFont:Sass.androidFont]} >{text}</Text>;
LText.defaultProps = {
    name:"LText",
    text:"LargeText fdfvsdfdsvdsvdvdsx",
    style:{}
};
 
export default LText;