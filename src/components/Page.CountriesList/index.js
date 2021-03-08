// @flow
import * as React from 'react';
import {FlatList, TextInput, View} from 'react-native';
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
import {Util} from '../../util';
import Button from '../Button';
import {SetToast} from '../../redux/redux.actions/setToast';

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

let Countries = [
    {name: "All", code: "All"},
    {name: "Afghanistan", code: "004"},
    {name: "Albania", code: "008"},
    {name: "Algeria", code: "012"},
    {name: "American Samoa", code: "016"},
    {name: "AndorrA", code: "020"},
    {name: "Angola", code: "024"},
    {name: "Anguilla", code: "660"},
    {name: "Antarctica", code: "010"},
    {name: "Antigua and Barbuda", code: "028"},
    {name: "Argentina", code: "032"},
    {name: "Armenia", code: "051"},
    {name: "Aruba", code: "533"},
    {name: "Australia", code: "036"},
    {name: "Austria", code: "040"},
    {name: "Azerbaijan", code: "031"},
    {name: "Bahamas", code: "044"},
    {name: "Bahrain", code: "04"},
    {name: "Bangladesh", code: "050"},
    {name: "Barbados", code: "052"},
    {name: "Belarus", code: "112"},
    {name: "Belgium", code: "056"},
    {name: "Belize", code: "084"},
    {name: "Benin", code: "204"},
    {name: "Bermuda", code: "060"},
    {name: "Bhutan", code: "064"},
    {name: "Bolivia", code: "068"},
    {name: "Bonaire, Sint Eustatius and Saba", code: "535"},
    {name: "Bosnia and Herzegovina", code: "070"},
    {name: "Botswana", code: "072"},
    {name: "Bouvet Island", code: "074"},
    {name: "Brazil", code: "076"},
    {name: "British Indian Ocean Territory", code: "086"},
    {name: "Brunei Darussalam", code: "096"},
    {name: "Bulgaria", code: "100"},
    {name: "Burkina Faso", code: "854"},
    {name: "Burundi", code: "108"},
    {name: "Cabo Verde", code: "132"},
    {name: "Cambodia", code: "116"},
    {name: "Cameroon", code: "120"},
    {name:"Saudi Arabia",code:"682"},
    {name:"Canada",code:"124"},
    {name:"China",code:"156"},
    {name:"Egypt",code:"818"},
    {name:"India",code:"356"},
    {name:"Indonesia",code:"360"},
    {name:"Italy",code:"380"},
    {name:"Japan",code:"392"},
    {name:"Jordan",code:"400"},
    {name:"Kuwait",code:"414"},
    {name:"Lebanon",code:"422"},
    {name:"United Arab Emirates",code:"784"},
    {name:"United Kingdom",code:"826"},
    {name:"United States of America",code:"840"}]


    const getCountriesList = () => {
        setCountriesList(Countries);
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
        if (selectedIndex > -1) {
            copiedList.splice(selectedIndex, 1);
            setSelectedCountries(copiedList);
        } else {
            setSelectedCountries([...selectedCountries, code]);
        }

    };

    const renderItem = ({item}) => {
        const isSelected = selectedCountries.indexOf(item.code) > -1;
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
            <Button label={`SELECT`} action={onFinish}
                    style={{width: '100%', height: 70, borderRadius: 0}}/>
        </PageContainer>
    );
};

