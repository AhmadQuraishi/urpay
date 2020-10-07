import React,{useEffect} from 'react'
import {View} from 'react-native'
import LText from '../Typogrphy/LText'
import RText from  '../Typogrphy/RText'
import  Titel from  '../Typogrphy/LText'
import Style from './style.scss'




const CardComponent = props=>{
    const {label,type,leftMargin} =props
    
    const desicion =obj=>{
        switch(obj) {
            case"blue":
                return <LText text={label} style={[leftMargin?Style.leftMargin:null,Style.blue]}/>
            case "gray":
                return <RText text={label} style={[leftMargin?Style.leftMargin:null,Style.GrayColor]}/>
            case "black":
                return <RText text={label} style={[leftMargin?Style.leftMargin:null,Style.black]}/>
            
            default:
                return  <RText text={label} style={[leftMargin?Style.leftMargin:null]}/>
            }


    }

    return(
        desicion(type)
    )


}

export default CardComponent