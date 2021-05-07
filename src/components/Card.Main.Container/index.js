// @flow
import * as React from 'react';
import {TouchableOpacity, TouchableWithoutFeedback, View} from 'react-native';
import style from './style';
import LinearGradient from 'react-native-linear-gradient';
import {AppStyles} from '../../App.style';
import Icon from '../Icons';
import Text from '../Text';
import {Util} from '../../util';
import {GradientContainer} from '../GradientContainer';
import {ActionSheet} from '../ActionSheet';


type Props = {
    leftTitleTop?: string,
    rightTitleTop?: string,
    leftTitleBottom?: string,
    leftTitleBottomExt?: string,
    rightIconBottom?: string,
    iconAction: ()=>void,
    style?: {},
    height: number
};

export const Card_Main_Container = (props: Props) => {
    const [left, setLeft] = React.useState(null);

    const remove = () => {
        props.iconAction('remove');
    };

    return (
        <View style={[style.mainContainer, props.style]}>
            {/*<View styel={style.shape}>*/}

            {/*</View>*/}
            <View style={style.topRow}>
                <Text weight={'normal'} style={style.topRow1}>{props.leftTitleTop ? props.leftTitleTop : null}</Text>
                <Text weight={'light'} style={style.topRow2}>{props.rightTitleTop ? props.rightTitleTop : null}</Text>
            </View>
            <View>
                {/*<View style={style.line1}>*/}
                {/*</View>*/}
            </View>
            <View>
                {/*<View style={style.line1}>*/}
                {/*</View>*/}
            </View>
            <View style={style.bottomRow}>
                <View style={style.currencyCode}>
                    <Text weight={'normal'}
                          style={style.amount}>{props.leftTitleBottom ? props.leftTitleBottom : null}</Text>
                    <Text weight={'normal'}
                          style={style.currency}>{props.leftTitleBottomExt ? props.leftTitleBottomExt : null}</Text>
                </View>
                <ActionSheet type={'native'} actions={[{label: 'Remove', action: remove}]}
                             iconColor={AppStyles.base_color_10} iconWidth={18}/>
            </View>
        </View>
    );
};
