import * as React from 'react';
import {StyleSheet} from "react-native";
import {AppStyles} from "../../App.style";
import {Util} from "../../util";

const style = StyleSheet.create({
    mainPageContainer: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    scrollViewContainer: {},
    textContainer: {
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        marginTop: 20,
        width: "80%",
    },
    title: {
        color: AppStyles.content_heading_color_1,
        marginBottom: 10,
        textAlign: 'center'
    },
    subTitle: {
        color: AppStyles.content_text_color_1,
        textAlign: 'center'
    },
    indicatorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 50,
        zIndex: 2,
    },
    getStartedButt: {
        width: "80%",
        marginTop:50
    },
    getStartedFont:{
        fontSize:Util.Functions.FontSize(11)
    }
})

export default style
