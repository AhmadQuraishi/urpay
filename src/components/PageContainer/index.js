// @flow
import * as React from 'react';
import {View, ScrollView} from 'react-native';
import style from './style';
import {AppStyles} from '../../App.style';


type PageContainerType = {
    withScroll: boolean,
    withPadding: boolean,
    bgColor: string,
    style?: *,
    children: *,
}
const PageContainer = (props: PageContainerType): * => {
    const getMainStyles = () => {
        return (
            [
                style.container,
                {paddingHorizontal: props.withPadding === true ? AppStyles.page_padding : 0},
                {backgroundColor: props.bgColor},
            ]
        );
    };

    if (props.withScroll === true) {
        return (
            <ScrollView contentContainerStyle={[...getMainStyles(), {flex: 0}, props.style]}>
                {
                    props.children
                }
            </ScrollView>
        );
    } else {
        return (
            <View
                style={[...getMainStyles(), props.style]}>
                {
                    props.children
                }
            </View>
        );
    }
};

PageContainer.defaultProps = {
    withScroll: false,
    withPadding: true,
    bgColor: AppStyles.body_bg_color_4,
};

export default PageContainer;
