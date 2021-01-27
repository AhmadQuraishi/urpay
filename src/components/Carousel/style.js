import * as React from 'react';
import {StyleSheet} from "react-native";
import {AppStyles} from "../../App.style";
import {Util} from "../../util";

const style = StyleSheet.create({
    mainPageContainer: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        backgroundColor: AppStyles.body_bg_color_5,
    },
    scrollViewContainer: {},
    textContainer: {
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        marginTop: 30,
        width: "80%",
        flexWrap:"wrap"
    },
    title: {
        color: AppStyles.primary_color_2,
        marginBottom: 10,
        textAlign: 'center'
    },
    subTitle: {
        color: AppStyles.base_color_3,
        textAlign: 'center',
        fontSize:18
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
        marginTop:30
    },

})

export default style
