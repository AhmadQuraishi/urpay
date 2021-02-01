// @flow
import * as React from 'react';
import {
    View,
    ScrollView,
    TouchableOpacity, TouchableWithoutFeedback,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {AppHeader} from '../../components/AppHeader';
import {AppStyles} from '../../App.style';
import Text from '../../components/Text';
import style from './style';
import InputField from '../../components/inputFields/TextInputField';
import {Questions} from './questions';
import {Articles} from './articlesCards';
import {Categories} from '../helpCenter.categories';
import {Videos} from './videosCards';
import {Footer} from '../helpCenter.footer';
import LinearGradient from 'react-native-linear-gradient';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import index from '../../components/customToast';
import {Util} from '../../util';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import PageContainer from '../../components/PageContainer';


const HelpCenter = (props) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const [search, openSearch] = React.useState(false);
    const [searchKey, setSearchKey] = React.useState(null);
    const [loading, setloading] = React.useState(false);
    const timeoutVar = React.useRef(null);

    const onSelectSearch = (id) => {
        openSearch(false);
        setAPIData(searchKey);
    };


    React.useEffect(() => {
        console.log('TTTT');
        getData();
    }, []);

    const [apiData, setAPIData] = React.useState();

    const getData = React.useCallback(async () => {
        console.log('Insdie');
        let FAQs = [];
        try {
            setloading(true);
            console.log('CALING');
            let response = await API.API_Calls.HelpCenter.getMostViewed({
                lang: 'en',
                limit: 5,
                feild: 'answer',
                sortingOrder: -1,
                channels: API.CONSTANTS.HELP_CENTER_CHANNELS.CONSUMER,
            });
            if (response.withError === true) {
                setloading(false);
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                return;
            }
            // response.body.map((d, index) => {
            //     if (d.contentType === 'QS') {
            //         FAQs.push(d);
            //     }
            // });
            setAPIData(response.body);
            setloading(false);

        } catch (e) {
            console.log(e);
            setloading(false);
        }
    }, []);

    const Search = (val) => {
        if (timeoutVar !== null) {
            clearTimeout(timeoutVar.current);
        }
        timeoutVar.current = setTimeout(async () => {
            if (val !== undefined) {
                if (val.length < 3) {
                    return;
                }
                openSearch(true);
                let response = await API.API_Calls.HelpCenter.getSearch(val);
                if (response.withError === true) {
                    setloading(false);
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    return;
                }
                setSearchKey(response.body);
            }
        }, 500);
    };

    const goBack = () => {
        props.navigation.goBack();
    };

    const OnPressViewAll = (route, id) => {
        switch (route) {
            case 'HelpCenter':
                props.navigation.navigate('HelpCenter');
                break;
            case 'FAQ':
                props.navigation.navigate('FAQ');
                break;
            case 'Articles':
                props.navigation.navigate('Articles');
                break;
            case 'Videos':
                props.navigation.navigate('Videos');
                break;
        }
    };

    const getDatabyCategory = async (id) => {
        if (timeoutVar !== null) {
            clearTimeout(timeoutVar.current);
        }
        setloading(true);
        timeoutVar.current = setTimeout(async () => {
            let array = [];
            try {
                let response = await API.API_Calls.HelpCenter.getFAQbyCategories(id);
                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    return;
                }
                if (response.body == undefined) {
                    array = [];
                } else if (response.body.length > 5) {
                    for (let i = 0; i < 5; i++) {
                        array.push(response.body[i]);
                    }
                } else {
                    array = response.body;
                }
                setAPIData(array);
                setloading(false);
            } catch (e) {
                dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
            }
        }, 1000);
    };

    return (
        <PageContainer withPadding={false}>
            <LinearGradient colors={AppStyles.gradiant_color_1} style={style.header}>
                <AppHeader style={{backgroundColor: 'transparent'}} headerText={'Help Center'}
                           leftIcon={{icon: 'Back', action: search ? () => openSearch(false) : goBack}}/>
            </LinearGradient>
            <View style={style.categoriesContainer}>
                <Categories getDatabyCategory={getDatabyCategory}/>
            </View>

            <PageContainer withPadding={false} withScroll={true}>
                {
                    loading ?
                        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', height: '100%'}}>
                            <ActivityIndicator/>
                        </View>
                        :
                        <>
                            <View style={style.mainContainer}>
                                <Questions OnPressViewAll={OnPressViewAll} data={apiData}/>
                            </View>
                            <Footer/>
                        </>
                }
            </PageContainer>

        </PageContainer>
    );
};

export default HelpCenter;
