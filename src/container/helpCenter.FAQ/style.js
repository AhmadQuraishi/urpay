import * as React from 'react';
import {StyleSheet, Dimensions, View} from 'react-native';
import {AppStyles} from "../../App.style";

const style = StyleSheet.create({
    questionContainer:{
        borderBottomColor:AppStyles.base_color_7,
        borderBottomWidth:0.5,
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center',
        padding:AppStyles.page_padding
    },
    answerContainer:{
        paddingVertical:10,
        paddingHorizontal:AppStyles.page_padding,
        borderBottomColor:AppStyles.base_color_5,
        borderBottomWidth:0.5,
    },
    header:{
        backgroundColor:AppStyles.body_bg_color_1,
        paddingVertical:20,
        zIndex:10
    },
    searchContianer:{
        paddingHorizontal:AppStyles.page_padding,
        paddingVertical:10
    },
    categoriesContainer:{
        paddingLeft:AppStyles.page_padding,
        backgroundColor:AppStyles.body_bg_color_5,
        alignItems:'center',
        justifyContent:'center',
        paddingVertical:10,
    },
    mainContainer:{
        backgroundColor:AppStyles.body_bg_color_5,
    },
    Label:{
        color:AppStyles.base_color_1,
        marginVertical:10,
    },
    labelsContainer:{
        flexDirection:'row',
        justifyContent:'space-between',
        paddingRight:AppStyles.page_padding
    },
    questionsTitle:{
        borderBottomColor:AppStyles.base_color_7,
        borderBottomWidth:0.5,
        paddingLeft:AppStyles.page_padding
    },
    searchResultContainer:{
        borderBottomColor:AppStyles.base_color_8,
        borderBottomWidth:0.5,
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center',
        padding:20
    },
})

export default style
