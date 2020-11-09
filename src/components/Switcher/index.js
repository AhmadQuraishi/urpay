// @flow
import React, {useEffect} from 'react';
import {Switch, StyleSheet} from 'react-native'
import {AppStyles} from "../../App.style";


type props = {
    style?: object,
    value: Boolean,
    upperFunction: ()=>void
}


const Switcher = (props) => {
    const {upperFunction, style, value} = props
    useEffect(() => {
    }, [value])


    return (
        <Switch
            style={[style, styles.switch]}
            trackColor={{false: AppStyles.base_color_8, true: AppStyles.primary_color_2}}
            thumbColor={AppStyles.base_color_10}
            ios_backgroundColor={AppStyles.base_color_7}
            onValueChange={() => upperFunction(!value)}
            value={value}
        />)
}
Switcher.defaultProps = {
    style: {},
    value: false,
    upperFunction: (value) => console.log(value)
};


const styles = StyleSheet.create({
    switch: {
        transform: [
            {scale: 0.8},
            {translateX:20}
        ]
    }
})
export default Switcher;
