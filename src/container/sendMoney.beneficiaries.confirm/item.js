// @flow
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import Clipboard from '@react-native-community/clipboard';
import style from './style';
import {useDispatch} from 'react-redux';
import {SetToast} from '../../redux/redux.actions/setToast';
import Text from '../../components/Text';
import Icon from '../../components/Icons';
import {AppStyles} from '../../App.style';

type Props = {
    style: any,
    copyValue: string,
    title: string,
    subTitle: string,
};
export const DetailsScreen_Item = (props: Props): * => {
    const dispatch = useDispatch();

    const onCopy = () => {
        Clipboard.setString(props.copyValue);
        dispatch(SetToast('Value has been copied successfully', 'success'));
    };

    return (
        <View style={[style.itemContainer, props.style]}>
            <View style={{flexDirection: 'column',marginLeft:10}}>
                <Text size={4} style={{color: AppStyles.base_color_5, marginBottom: 5}}>{props.title}</Text>
                <Text size={5}>{props.subTitle}</Text>
            </View>
            {
                props.copyValue !== undefined &&
                <TouchableOpacity onPress={onCopy}>
                    <Icon name={'Copy'} width={25} height={25} fill={AppStyles.primary_color_2}/>
                </TouchableOpacity>
            }
        </View>
    );
};
