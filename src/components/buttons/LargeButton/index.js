import React from 'react'
import {TouchableOpacity,StyleSheet,Text} from 'react-native'
import style from './style.scss'

 type LargeButtonProps = {
    label: string,
    action: () => void,
    color: 'primary' | 'secondary' ,
    disabled: boolean,
};

const LargeButton = (props:LargeButtonProps) => {

const {label,color,action,disabled} = props

   return(
   <TouchableOpacity style = {[disabled === true ? style.disableBtnOpacity : '',color ==='primary'? style.primary : style.secondary , style.Btn,styles.shadow] }
   onPress={action} disabled={disabled} >
    <Text style={[style.Txt,color ==='primary'? style.primaryTxt : color ==='secondary'? style.secondaryTxt : '']}>{label}
    </Text></TouchableOpacity>
   )

}
LargeButton.defaultProps = {
  color: 'primary' ,
  disabled: false,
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

export default LargeButton