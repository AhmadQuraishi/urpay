import React from 'react'
import {View} from 'react-native'
import LText from '../Typogrphy/LText'
import RText from  '../Typogrphy/RText'
import Style from './style.scss'

type props ={
    UpperLeft:React.ReactNode |Array<React.Node|String>,
    UpperRight:React.ReactNode|Array<React.Node|String>,
    DownLeft:React.ReactNode|Array<React.Node|String>,
    DownRight:React.ReactNode|Array<React.Node|String>,
    

}


const CardCell = props=>{
    const {UpperLeft,UpperRight,DownLeft,DownRight}=props

        const decider = (component=null,arr=[]) =>{
            if(typeof component=== 'string'){
                 arr.push(<RText text={component}/>)
            }
        
            else if(Array.isArray(component)){
                 component.map(element =>{return decider(element,arr)})

            } 
            else  {
                arr.push(component)              
            }
            return arr
        }
        
        

    return (
        <View style={Style.Cell}>
            <View style={Style.row}>
            <View style={Style.row}>
                {(UpperLeft!=null)&&decider(UpperLeft)}
                </View>
                <View style={Style.row}>
                {(UpperRight!=null)&&decider(UpperRight)}
                </View>
            </View>
            <View style={Style.row}>
            <View style={Style.row}>
                {(DownLeft!=null)&&decider(DownLeft)}
                </View>
                <View style={Style.row}>
                {(DownRight!=null)&&decider(DownRight)}
                </View>
            </View>
        </View>
    )
}

export default  CardCell