// @flow
import * as React from 'react';
import {Animated, View} from 'react-native';
import style from './sectionsContainer.style';
import {TopupOptions_CardHeader} from './cardHeader';
import {TopupOptions_AmountSection} from './amtSection';
import {TopupOptions_Types} from './types';
import type {TopupOptionsContextType} from './index.type';
import {TopupOptionsContext} from './index';
import {Util} from '../../util';

type Props = {};
export const ToupOptions_SectionsContainer = (props: Props) => {
    const TopupOptionsContextState: TopupOptionsContextType = React.useContext(TopupOptionsContext);
    const animation1Ref = React.useRef(new Animated.Value(0)).current;

    React.useEffect(() => {

    }, [TopupOptionsContextState.topupOptions.selectedTopupOption]);
    return (
        <View>
            <TopupOptions_CardHeader/>
            <View style={style.mainContainer}>
                <TopupOptions_AmountSection/>
                <TopupOptions_Types/>
            </View>
        </View>
    );
};
