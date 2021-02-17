// @flow
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import {useTranslation} from 'react-i18next';
import Icon from '../Icons';
import Text from '../Text';
import {Util} from '../../util';
import {RadioButton_Item} from '../inputFields/RadioButton/item';
import {AppStyles} from '../../App.style';

type Props = {
    lang: string,
    isSelected: boolean,
};
export const Languages_Item = (props: Props) => {
    const {t} = useTranslation();


    const onLanguageChange = (id: string) => {
        Util.Functions.ChangeLanguage(id);

    };

    const getLanguageFlag = () => {
        switch (props.lang) {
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
        switch (props.lang) {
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
                return ('Philippie');
        }
    };
    return (
        <TouchableOpacity onPress={onLanguageChange.bind(this, props.lang)}
                          style={{
                              flexDirection: 'row',
                              alignItems: 'flex-end',
                              justifyContent: 'space-between',
                              marginVertical: 5,
                              borderBottomWidth: 1,
                              borderBottomColor: AppStyles.base_color_8,
                          }}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Icon name={getLanguageFlag()} width={45} height={45}/>
                <Text size={8} weight={'regular'} style={{marginLeft: 10}}>{getLanguageName()}</Text>
            </View>
            <RadioButton_Item size={25} isSelected={props.isSelected} onPress={onLanguageChange} id={props.lang}/>
        </TouchableOpacity>
    );
};

Languages_Item.defaultProps = {
    isSelected: false,
};

