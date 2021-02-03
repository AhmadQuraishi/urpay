// @flow
import * as React from 'react';
import {ActivityIndicator, ScrollView, TouchableOpacity, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {AppHeader} from '../../components/AppHeader';
import {AppStyles} from '../../App.style'
import Text from '../../components/Text'
import style from './style'
import InputField from '../../components/inputFields/TextInputField';
import LinearGradient from "react-native-linear-gradient";
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Categories} from '../helpCenter.categories';

const HelpCenterHeader = (props) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const [search, openSearch] = React.useState(false);
    const [searchKey, setSearchKey] = React.useState(null);
    const timeoutVar = React.useRef(null);

    const onSelectSearch = (id) => {
        openSearch(false);
        props.OnPressViewAll('FAQ')
        //setSearchKey(null);
    };


    const Search = (val) => {
        if (timeoutVar !== null) {
            clearTimeout(timeoutVar.current);
        }
        timeoutVar.current = setTimeout(async() => {
            if (val !== undefined) {
                if (val.length < 3) {
                    return;
                }
                openSearch(true);
                let response = await API.API_Calls.HelpCenter.getSearch(val);
                if (response.withError === true) {
                    //setloading(false);
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    return;
                }
                setSearchKey(response.body);
                // } catch(e) {
                //     setloading(false);
                //     dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                //     return;
                // }
            }
        }, 500);
    };

    return (
        <>
        <LinearGradient colors={AppStyles.gradiant_color_1} style={style.header}>
            <AppHeader style={{backgroundColor:'tranperant'}} headerText={'Help Center'}
                       leftIcon={{icon: 'Back', action: search ? () => openSearch(false) : props.goBack}}>
                <View style={style.searchContianer}>
                    <Text size={6} style={{color: AppStyles.base_color_10}}>{t('helpCenter.messages.1')}</Text>
                    <InputField validationMessage={''} label={null} onFocus={() => console.log('12')}
                                placeholder={t('general.search')} onFocusOut={Search} name={'search'}
                                onChange={Search} style={{marginTop: 10}} />
                </View>
            </AppHeader>
        </LinearGradient>
            {search ?
                searchKey === null ? <ActivityIndicator/> :
                    <View style={{width: '100%', height: '100%', zIndex: 5}}>
                        <View style={{
                            position: 'absolute',
                            top: 0,
                            backgroundColor: 'white',
                            width: '100%',
                            height: '100%',
                        }}/>
                        {searchKey.map((word) => {
                                return (
                                    <TouchableOpacity onPress={() => onSelectSearch(word.id)}
                                                      style={style.searchResultContainer}>
                                        <Text style={{color: AppStyles.base_color_1}} weight={'light'}
                                              size={6}>{word.text.en}</Text>
                                    </TouchableOpacity>
                                );
                            },
                        )}
                    </View>
                :
                <View style={style.categoriesContainer}>
                    <Categories />
                </View>
            }
            </>
    );
};

export default HelpCenterHeader

