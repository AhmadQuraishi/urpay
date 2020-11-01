import React from 'react'
import {View} from 'react-native'
import Style from './style.scss'

// type props = {
//     componenet:Array 
//     UperRight:{label:string,type:String,leftMargin:String}|Array<{label:String,type:String,leftMargin:String}> ,
//     UpperLeft:{label:string,type:String,leftMargin:String}|Array<{label:String,type:String,leftMargin:String}> ,
//     DownRight:{label:string,type:String,leftMargin:String}|Array<{label:String,type:String,leftMargin:String}> ,
//     DownLeft:{label:string,type:String,leftMargin:String}|Array<{label:String,type:String,leftMargin:String}> 
// 
const ListCard = props => {
    const {style} = props
    return (
        <View style={[{
            shadow: {
                shadowColor: "gray",
                shadowOffset: {
                    width: 0,
                    height: 2,
                },
                shadowOpacity: 0.25,
                shadowRadius: 6,
            },
            elevation: 2
        }, Style.MainContainer, style]}>
            {props.children}


        </View>
    )
}


export default ListCard