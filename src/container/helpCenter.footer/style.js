import * as React from 'react';
import {StyleSheet, Dimensions, View} from 'react-native';
import {AppStyles} from "../../App.style";

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
const style = StyleSheet.create({
    footer:{
        backgroundColor:AppStyles.body_bg_color_1,
        paddingBottom:10,
        marginTop:40,
        position:'relative',
        bottom:0,
        height:'100%'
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

})

export default style
