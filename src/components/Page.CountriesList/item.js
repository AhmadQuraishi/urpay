// @flow
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import {useTranslation} from 'react-i18next';
import Icon from '../Icons';
import Text from '../Text';
import {Util} from '../../util';
import {RadioButton_Item} from '../inputFields/RadioButton/item';
import {AppStyles} from '../../App.style';
import {CheckBox} from '../Checkbox';

type Props = {
    name: string,
    code:string,
    isSelected: boolean,
    onClick:any,
};
export const Countries_Item = (props: Props) => {
    const {t} = useTranslation();

    const getLanguageFlag = () => {
        switch (props.name) {
            case Util.Constants.LANGUAGES.AR:
                return ('KSA_Flag');
            case Util.Constants.LANGUAGES.EN:
                return ('United_Flag');
            case Util.Constants.LANGUAGES.UR:
                return ('Pakistan_Flag');
            case Util.Constants.LANGUAGES.HI:
                return ('India_Flag');
            case Util.Constants.LANGUAGES.BN:
                return ('Bangladesh_Flag');
            case Util.Constants.LANGUAGES.TL:
                return ('Philippines_Flag');
        }
    };

    const getLanguageName = () => {
        switch (props.name) {
            case Util.Constants.LANGUAGES.AR:
                return ('Arabic');
            case Util.Constants.LANGUAGES.EN:
                return ('English');
            case Util.Constants.LANGUAGES.UR:
                return ('Urdu');
            case Util.Constants.LANGUAGES.HI:
                return ('Hindi');
            case Util.Constants.LANGUAGES.BN:
                return ('Bangaly');
            case Util.Constants.LANGUAGES.TL:
                return ('Tagalog');
        }
    };
    return (
        <TouchableOpacity onPress={props.onClick.bind(this,props.code)}
                          style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              paddingVertical: 10,
                              borderBottomWidth: 1,
                              borderBottomColor: AppStyles.base_color_8,
                          }}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Icon name={getLanguageFlag()} width={40} height={40}/>
                <Text size={8} weight={'regular'} style={{marginLeft: 10}}>{props.name}</Text>
            </View>
            <CheckBox size={25} isSelected={props.isSelected} onPress={props.onClick} id={props.code}/>
        </TouchableOpacity>
    );
};

Countries_Item.defaultProps = {
    isSelected: false,
};
