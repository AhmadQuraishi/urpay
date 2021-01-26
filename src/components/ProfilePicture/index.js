// @flow
import * as React from 'react';
import {View, TouchableOpacity, Image} from 'react-native';
import style from './style';
import Icon from '../Icons';
import Text from '../Text';
import {useTranslation} from 'react-i18next';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';


type Props = {
    img?: string,
    mainContainerStyle?: any,
    showName?: boolean,
    profileName: string | null,
    profileNamePosition: 'bottom' | 'right',
    imgSize?: number,
    imgBgColor?: any,
    profileNameTextStyle?: any,
    onClick: ()=>void,
};
export const ProfilePicture = (props: Props): any => {
    const {t} = useTranslation();
    return (
        <TouchableOpacity
            style={[style.mainContainer, props.profileNamePosition === 'right' ? style.mainContainerRowView : null, props.mainContainerStyle]}
            onPress={props.onClick}>
            {
                props.img ?
                    <Image
                        source={{uri: props.img}}
                        style={[{
                            backgroundColor: props.imgBgColor,
                            width: props.imgSize,
                            height: props.imgSize,
                            borderRadius: props.imgSize / 2,
                        }]}/>
                    :
                    <View style={[{
                        backgroundColor: props.imgBgColor,
                        width: props.imgSize,
                        height: props.imgSize,
                        borderRadius: props.imgSize / 2,
                    }]}>
                        <Icon name={'Animation_Profile'}/>
                    </View>
            }

            {
                props.showName &&
                <Text size={2} numberOfLines={1}
                      style={[style.userName, props.profileNamePosition === 'right' ? style.userNameRowView : null, props.profileNameTextStyle]}>
                    {props.profileName ? props.profileName : t('general.helloThere')}
                </Text>
            }
        </TouchableOpacity>
    );
};

ProfilePicture.defaultProps = {
    imgSize: 60,
    showName: true,
    imgBgColor: `rgba(${Util.Functions.HexToRgb(AppStyles.base_color_10)},0.5)`,
    profileNamePosition: 'bottom',
};
