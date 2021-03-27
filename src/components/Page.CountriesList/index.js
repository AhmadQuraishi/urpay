// @flow
import * as React from 'react';
import {FlatList, TextInput, TouchableOpacity, View} from 'react-native';
import style from './style';
import PageContainer from '../PageContainer';
import {AppHeader} from '../AppHeader';
import {AppStyles} from '../../App.style';
import {useTranslation} from 'react-i18next';
import Icon from '../Icons';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {Countries_Item} from './item';
import _ from 'lodash';
import Button from '../Button';
import {Util} from '../../util'
type Props = {
    close: (countriesList: null | { name: string, code: string }[])=>void,
    selectedCountriesList: { name: string, code: string }[],
    onSubmit:any,
};
export const Pages_CountriesList = (props: Props) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const reduxState: ReducerTypes = useSelector(state => state);
    const [allCountries, setCountriesList] = React.useState([]);
    const [filteredCountries, setFilteredCountries] = React.useState(null);
    const [selectedCountries, setSelectedCountries] = React.useState([]);


    React.useEffect(() => {
        getCountriesList();
    }, []);

    const onFinish = () => {
        props.close(selectedCountries);
    };

    const close = () => {
        props.close(null);
    };



    const getCountriesList = () => {
        setCountriesList(Util.Constants.COUNTRIES);
        setTimeout(() => {
            setSelectedCountries(props.selectedCountriesList);
        }, 200);
    };

    const onSearch = (value) => {
        if (!value) {
            setFilteredCountries(null);
        }

        const result = _.filter(allCountries, (contact) => {
            return (
                contact.name.toLowerCase().indexOf(value.trim().toLowerCase()) > -1 ||
                contact.code.indexOf(value.trim().toLowerCase()) > -1
            );
        });
        setFilteredCountries(result);
    };

    const onSelect = (code: string) => {
        const selectedIndex = selectedCountries.indexOf(code);
        const copiedList = [...selectedCountries];
        copiedList.splice(selectedIndex, 1);
        if (selectedIndex > -1) {
            if (selectedIndex !== copiedList.indexOf('All')){
                if (copiedList.indexOf('All') > -1) {
                    copiedList.splice(copiedList.indexOf('All'), 1);
                }
            }
            setSelectedCountries(copiedList);
        }
        else if (code==='All'){
            let i;
            let array = []
            for (i = 0; i < allCountries.length; i++) {
                array.push(allCountries[i].code)
            }
            setSelectedCountries(array);
        }
        else {
            if (copiedList.indexOf('All') > -1) {
                copiedList.splice(copiedList.indexOf('All'), 1);
            }
            setSelectedCountries([...copiedList, code]);
        }
    };

    const renderItem = ({item}) => {
        let isSelected = selectedCountries.indexOf(item.code) > -1;
      return (
            <Countries_Item onClick={onSelect} name={item.name} code={item.code} isSelected={isSelected} />
        );
    };

    return (
        <PageContainer withPadding={false} bgColor={AppStyles.body_bg_color_5}>
            <AppHeader
                headerText={'Countries List'}
                statusBarColor={AppStyles.primary_color_2}
                leftIcon={{icon: 'Cancel', action: close}}
                // rightIcon={[{icon: 'Filter', action: this.showFilterToggle}]}
            />
            <View style={style.searchContainer}>
                <Icon name={'Search'} width={25} height={25} fill={AppStyles.base_color_5}
                      style={style.searchIcons}/>
                <TextInput onChangeText={onSearch} style={style.searchInput}
                           placeholder={'Please enter'} placeholderTextColor={AppStyles.base_color_4}/>
            </View>
            <PageContainer withScroll={true} withPadding={true} bgColor={AppStyles.body_bg_color_5}
                           style={{paddingBottom: 100}}>
                <FlatList
                    data={filteredCountries || allCountries}
                    renderItem={renderItem}
                    extraData={filteredCountries}
                    keyExtractor={item => item.code}
                />
            </PageContainer>
            <Button label={selectedCountries.length>=238?'All Selected':`${selectedCountries.length-1} Selected`} action={onFinish}
                    style={{width: '100%', height: 70, borderRadius: 0}}/>
        </PageContainer>
    );
};

