// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './style';
import type {PageContainerType} from "../../util/types";


const PageContainer = (props: PageContainerType): * => {
    return (
        <View style={[style.container, props.style]}>
            {
                props.children
            }
        </View>
    );
};

export default PageContainer
