import * as React from 'react';
import {StyleSheet, Dimensions, View} from 'react-native';
import {AppStyles} from "../../App.style";

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
const style = StyleSheet.create({
    questionContainer:{
        borderBottomColor:AppStyles.base_color_5,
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
    categoriesLabel:{
        color:AppStyles.base_color_4,
        marginVertical:10,
    },
    mainContainer:{
        backgroundColor:AppStyles.body_bg_color_5,
        flex:1,
    },
    articlesContainer:{
        paddingLeft:AppStyles.page_padding,
        paddingTop:20,
        marginBottom:10,
    },
    videosContainer:{
        paddingLeft:AppStyles.page_padding,
        paddingTop:20,
    },
    Label:{
        color:AppStyles.base_color_1,
        marginVertical:10,
    },
    viewAllLabel:{
        marginVertical:10,
        color:AppStyles.primary_color_3
    },
    labelsContainer:{
        flexDirection:'row',
        justifyContent:'space-between',
        paddingRight:AppStyles.page_padding
    },
    questionsTitle:{
        borderBottomColor:AppStyles.base_color_5,
        borderBottomWidth:0.5,
        paddingLeft:AppStyles.page_padding
    },
    container: {
        borderRadius: AppStyles.card_border_radius,
        // borderColor:'red',
        // borderWidth:0.5,
        shadowColor: AppStyles.base_color_5,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 6,
        elevation: 5,
    },
    CATcontainer: {
        flexDirection: 'row',
        borderRadius:60,
        padding:6,
        justifyContent:'center',
        alignItems:'center'
    },
    active:{
        backgroundColor:AppStyles.body_bg_color_1,
    },
    inactive:{
        backgroundColor:AppStyles.body_bg_color_5,
    },
    footer:{
        backgroundColor:AppStyles.body_bg_color_1,
        paddingBottom:20,
        height:'100%',
        marginTop:40,
    },
    footerHeadContainer:{
        padding:AppStyles.page_padding,
    },
    footerlinksContainer:{
        borderTopColor:AppStyles.base_color_8,
        borderTopWidth:0.5,
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center',
        padding:AppStyles.page_padding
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
