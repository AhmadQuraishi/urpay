import React from 'react'
import {StyleSheet,View,TouchableWithoutFeedback, Text,StatusBar} from 'react-native'
import style from './header.style.scss'
import Icon from '../Icons/index'
import Title from '../Typogrphy/Title'
 type PageHeader2Props = {
    headerText: String,
    TextStyle:Object,
    iconLeft: Array<{name:string,color:string,size:Number,action:()=>void }>,
    iconRight:Array<{name:string,color:string,size:Number,action:()=>void }>,
    isTransparent: Boolean,
    height?:Number,
    backgroundColor?:String,
  };


const PageHeader2 = (props:PageHeader2Props) => {
const {headerText,textStyle,iconLeft,iconRight,isTransparent,backgroundColor,shadow} = props
  return(
    <View style = { [isTransparent  ? style.transparent : {backgroundColor:backgroundColor}, style.structure,shadow&&styles.shadow]}>

        <StatusBar barStyle={'light-content'} translucent={isTransparent} backgroundColor={backgroundColor}></StatusBar>

        {iconLeft? iconLeft.map((icon) => { return ( <TouchableWithoutFeedback onPress={icon.action}><View style={style.LeftIconWrapper}>
        <Icon  name={icon.name} width={icon.size} height={icon.size} fill={icon.color} /></View></TouchableWithoutFeedback >)}):<View style={style.LeftIconWrapper}></View>}


    {headerText ? <Title style={[textStyle,style.HeaderText]} text={headerText}/>:<View  style={style.HeaderText}></View>}

    {iconRight ? iconRight.map((icon) => { return ( <TouchableWithoutFeedback onPress={icon.action}><View style={style.RightIconWrapper}>
        <Icon  name={icon.name} width={icon.size} height={icon.size} fill={icon.color} /></View></TouchableWithoutFeedback >)}):<View style={style.RightIconWrapper}></View>}

    </View>
   )

}
const styles = StyleSheet.create({
  shadow:{
      shadowColor:"#000",
      shadowOffset: {
      width: 0,
      height: 2,},
      shadowOpacity: 0.25,
      shadowRadius: 6,
      elevation: 5,  
}
})
PageHeader2.defaultProps = {
    headerText:'',
    iconLeft:[{name:'',color:'#000',size:20}],
    iconRight:[{name:'',color:'#000',size:20}],
    isTransparent: false,
    textStyle:{color:'black',fontSize:20,lineHeight:60},
  }


export default PageHeader2