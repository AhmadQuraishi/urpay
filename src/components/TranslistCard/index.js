import React from 'react'
import {View,StyleSheet} from 'react-native'
import Card from '../Card/index'
import Icon from '../Icons' 
import Title from '../Typogrphy/Title'
import RText from '../Typogrphy/RText'
import LText from '../Typogrphy/LText'
import {AppStyles} from '../../App.style'
type props={
    firstRow:{left:string,right:String},
    secRow:String,
    }

const BasicCard2=(props)=>{
    const {firstRow,secRow}=props
    ///const currency = secRow.rightValue.slice(secRow.rightValue.length - 3);
    //const amount = secRow.rightValue.slice(0, -3);

    return(
    <Card style={styles.basicCard}>
        <View style={styles.border}>
        <View style={styles.sameLine}>
        <LText style={{color:AppStyles.font_colored,fontWieght:'bold'}} text={firstRow.leftValue}/>
        <RText text={firstRow.rightValue}/>
        </View>
        </View>
        <View style={styles.sameLine}>
        <View>
        <RText style={styles.graytxt} text={secRow.leftLabel}/>
        <RText style={styles.blacktxt} text={secRow.leftValue}/>
        </View>
        <RText style={{fontSize:16,fontWeight:'bold'}} text={secRow.rightValue}/>
        </View>
       
    </Card>)
}

const styles= StyleSheet.create({
    basicCard:{
        width:'100%',
        alignSelf: 'center',
        paddingLeft:20,
        paddingTop:12,
        paddingBottom: 12,
        paddingRight: 18,
        marginBottom: 5,
    }
    ,
    blacktxt:{
      color:'#000',
    },
    graytxt:{
        color:AppStyles.font_light,
    },
    sameLine:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding:3,
        alignItems:'center',
    },
    border:{
        borderBottomWidth: 0.5,
        borderBottomColor:'gray',
    },
    sameLineNoSpace:{
        flexDirection: 'row',
        flex:1,
    },
    sameLineWithSpace:{
        flexDirection: 'row',
        flex:1,
        justifyContent: 'space-around'
    }
})

export default BasicCard2