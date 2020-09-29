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


const Heading  = ({text,style,...props}) => <Text style={[Style["heading"],style,Platform.OS === 'ios'?Sass.iosFont:Sass.androidFont]} >{text}</Text>;
Heading.defaultProps = {
    name:"Heading",
    text:"Heading",
    style:{}
};
 
export default Heading;