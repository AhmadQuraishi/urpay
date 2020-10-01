import React from 'react'
import {TouchableOpacity,StyleSheet,Text} from 'react-native'
import {AppStyles} from '../../../App.style';

 type SmallButtonProps = {
    label: string,
    action: () => void,
    color: 'primary' | 'secondary' | 'white',
    shape: 'square' | 'round',
    disabled?: boolean,
};

const SmallButton = (props:SmallButtonProps) => {
  
    const {label,color,action,shape,disabled} = props

    const buttonMood = (color,shape) => {
        switch(color+" && "+shape) {
            case 'primary && square':
              return [styles.primary,styles.squareButton]
            case 'primary && round':
               return [styles.primary,styles.rrBtn]
              case 'secondary && round':
                return [styles.secondary,styles.rrBtn]
            case 'white && round':
                return [styles.white,styles.rrBtn]
            case 'white && square':
                    return [styles.white,styles.squareButton]
            default:
                return [styles.white,styles.squareButton]
          }
    }
 
   return(
   <TouchableOpacity style = {[disabled === true ? styles.disableBtnOpacity : '',buttonMood(color,shape),styles.shadow]}
   onPress={action} disabled={disabled}>
    <Text style={[styles.Txt ,color ==='primary'? styles.primaryTxt : color ==='secondary'&& shape==='round'? styles.secondaryTxt : styles.tertiaryTxt]}>{label}
    </Text></TouchableOpacity>
   )

}
 SmallButton.defaultProps = {
    color: 'primary',
    shape:'round' ,
    disabled: false,
  }
const styles = StyleSheet.create({ 
shadow:{   
    shadowColor: "#000",
    shadowOffset: {
    width: 0,
    height: 3,},
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 5, 
},
Txt:{
    fontSize: 16,
    fontWeight:'bold',
    textAlign:'center',
},
primaryTxt:{
    color:AppStyles.font_white,
},
secondaryTxt:{
    color:AppStyles.font_white,
},
tertiaryTxt:{
    color: '#000',
},
disableBtnOpacity:{
    opacity:AppStyles.disabled_opacity,
},
rrBtn:{
    justifyContent:'center',
    borderWidth:2,
    height:30,
    width:73,
    borderRadius: 23,
},
primary:{
    backgroundColor:AppStyles.button_primary,
    borderColor:AppStyles.button_primary,
},
secondary:{
    backgroundColor:AppStyles.button_secondary,
    borderColor:AppStyles.button_secondary,
},
white:{
    backgroundColor:'#fff',
    borderColor:'#fff',
},
squareButton:{
    justifyContent:'center',
    height:27,
    width:61,
    borderRadius: 5,
}

})

export default SmallButton