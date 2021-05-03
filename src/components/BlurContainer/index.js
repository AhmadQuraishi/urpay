// @flow
import * as React from 'react';
import {View} from 'react-native';
import {BlurView} from '@react-native-community/blur';
import {Platform} from "react-native"
type Props = {
    style: any,
    type: 'light' | 'dark',
    blurAmount: number,

};
export const BlurContainer = (props: Props) => {
    if(Platform.OS ==="androidd"){
        return(
          <View style={[props.style,{background:"transparent"}]}>
              {props.children}
          </View>
        )
    }

    return (
<View style={{flex:1}}>
        <BlurView
            style={props.style}
            blurType={props.type}
            blurAmount={props.blurAmount}
            reducedTransparencyFallbackColor={'white'}
        >

        </BlurView>
    {props.children}
</View>
    );
};
BlurContainer.defaultProps = {
    blurAmount: 10,
    type: 'light',
};
