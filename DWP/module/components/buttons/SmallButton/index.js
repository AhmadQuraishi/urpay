import React from 'react'
import {TouchableOpacity,StyleSheet,Text} from 'react-native'
import style from './style.scss'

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
              return [style.primary,style.squareButton]
            case 'primary && round':
               return [style.primary,style.rrBtn]
              case 'secondary && round':
                return [style.secondary,style.rrBtn]
            case 'white && round':
                return [style.white,style.rrBtn]
            case 'white && square':
                    return [style.white,style.squareButton]
            default:
                return [style.white,style.squareButton]
          }
    }
 
   return(
   <TouchableOpacity style = {[disabled === true ? style.disableBtnOpacity : '',buttonMood(color,shape),styles.shadow]}
   onPress={action} disabled={disabled}>
    <Text style={[style.Txt ,color ==='primary'? style.primaryTxt : color ==='secondary'&& shape==='round'? style.secondaryTxt : style.tertiaryTxt]}>{label}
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
})

export default SmallButton