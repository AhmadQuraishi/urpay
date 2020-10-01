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


const Title  = ({text,style,...props}) => <Text style={[Style["title"],style,Platform.OS === 'ios'?Sass.iosFont:Sass.androidFont]} >{text}</Text>;
Title.defaultProps = {
    name:"Title",
    text:"title",
    style:{}
};
 
export default Title