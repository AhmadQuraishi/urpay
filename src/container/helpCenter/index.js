// @flow
import * as React from 'react';
import {ActivityIndicator, ScrollView, TouchableOpacity, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {AppHeader} from '../../components/AppHeader';
import {AppStyles} from '../../App.style';
import Text from '../../components/Text';
import style from './style';
import InputField from '../../components/inputFields/TextInputField';
import {Questions} from './questions';
import {Articles} from './articlesCards';
import axios from 'axios';
import {Videos} from './videosCards';
import {Footer} from './footer';
import LinearGradient from 'react-native-linear-gradient';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';

const HelpCenter = (props) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const [search, openSearch] = React.useState(false);
    const [searchKey, setSearchKey] = React.useState(null);
    const [loading, setloading] = React.useState(false);
    const timeoutVar = React.useRef(null);

    const onSelectSearch = (id) => {
        () => openSearch(false);
        setSearchKey(null);
        props.navigation.navigate('SearchResult');
    };

    React.useEffect(() => {
        //  setloading(true)
        //  let FAQs = []
        //  let articles = []
        //  let videos = []
        //  let response =
        //  axios.get(`http://176.98.33.78/content/short-texts/normalFinder?feild=answer`,
        //      {
        //       params:{
        //          lang:'en',
        //          limit:7,
        //          sortingOrder:-1,
        //       }
        //  }
        // )
        //      .then((response) =>{
        //      response.data.map((d)=> {
        //          if (d.contentType === "article") {
        //              articles.push(d)
        //          }
        //          if (d.contentType === "video") {
        //              videos.push(d)
        //          }
        //          if (d.contentType === "QS") {
        //              FAQs.push(d)
        //          }
        //      })
        //      setAPIData({FAQ:FAQs,})
        //   setloading(false)

        // }).catch(err => console.log(err))
        getData();

    }, []);
    const [apiData, setAPIData] = React.useState({
        FAQ: [],
    });

    const getData = React.useCallback(() => {
        let FAQs = [];
        return new Promise(async (resolve, reject) => {
            try {
                setloading(true);
                let response = await API.API_Calls.HelpCenter.getMostViewed({
                    lang: 'en',
                    limit: 5,
                    feild: 'answer',
                    sortingOrder: -1,
                });
                if (response.withError === true) {
                    setloading(false);
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    return;
                }
                setloading(false);
                response.body.map((d, index) => {
                    if (d.contentType === 'QS') {
                        FAQs.push(d);
                    }
                });
                setAPIData({FAQ: FAQs});
                setloading(false);
                resolve();
            } catch (e) {
                setloading(false);
                reject();
            }
        });
    }, []);


    const [data, setData] = React.useState({
        videos: ['1', '2', '3', '4', '5', '6', '7', '8'],
        articles: ['1', '2', '3', '4', '5', '6', '7', '8'],
    });

    const Search = (val) => {
        if (timeoutVar !== null) {
            clearTimeout(timeoutVar.current);
        }
        timeoutVar.current = setTimeout(() => {
            if (val !== undefined) {
                if (val.length < 3) {
                    return;
                }
                openSearch(true);
                axios.get(`https://pwd-strapi.herokuapp.com/short-texts/searchFinder?&searchable=${val}`)
                    .then((response) => {
                        setSearchKey(response.data);
                    }).catch(error => console.log(error));
            }
        }, 500);
    };

    const goBack = () => {
        props.navigation.goBack();
    };

    const OnPressViewAll = (route) => {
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

    if (loading == true) {
        return (
            <View style={{
                flex: 1,
                justifyContent: 'center',
            }}>
                <ActivityIndicator size="large"/>
            </View>
        );
    }
    const setgggData = (val) => {
        setAPIData({...apiData, FAQ: val});
    };
    return (
        <ScrollView style={{backgroundColor: AppStyles.body_bg_color_5}}>
            <LinearGradient colors={AppStyles.gradiant_color_1} style={style.header}>
                <AppHeader style={{backgroundColor: 'tranperant'}} headerText={'Help Center'}
                           leftIcon={{icon: 'Back', action: search ? () => openSearch(false) : goBack}}/>
                <View style={style.searchContianer}>
                    <Text size={6} style={{color: AppStyles.base_color_10}}>{t('HelpCenter.messages.1')}</Text>
                    <InputField placeholder={t('general.search')} onFocusOut={Search}
                                onFocus={() => console.log('true')} name={'search'} onChange={Search}
                                style={{marginTop: 10}}/>
                </View>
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
                        }}></View>
                        {searchKey.map((word) => {
                                return (
                                    <TouchableOpacity onPress={onSelectSearch} style={style.searchResultContainer}>
                                        <Text style={{color: AppStyles.base_color_1}} weight={'light'}
                                              size={6}>{word.text.en}</Text>
                                    </TouchableOpacity>
                                );
                            },
                        )}
                    </View>
                :
                <>
                    <View style={style.categoriesContainer}>
                    </View>
                    <View style={style.mainContainer}>
                        <Questions OnPressViewAll={OnPressViewAll} data={apiData.FAQ}/>
                        <Videos OnPressViewAll={OnPressViewAll} data={data.videos}/>
                        <Articles OnPressViewAll={OnPressViewAll} data={data.articles}/>
                    </View>
                    <Footer/>
                </>
            }
        </ScrollView>
    );
};

export default HelpCenter;
/*
id:"5fec59a32106f400179f02cb",text:'Terminals',category_id:'5fec59b22106f400179f02cc'
id:"5fec490f2c806b00175ee0be",text:'Adding Funds',category_id:'5fec4af02c806b00175ee0c3'
id:"5fec449e2c806b00175ee0ae",text:'Setting',category_id:"5fec449e2c806b00175ee0ae"
id:"5fec3c092c806b00175ee093",text:'Registration',category_id:"5fec3c2b2c806b00175ee094"
id:"5feb10ff1a99270017921eb8",text:'Payment',category_id:"5feb11a11a99270017921eba"
id:"5feb022d1a99270017921ea1",text:'Security',category_id:"5feb04031a99270017921ea4"
id:"5feaf4b51a99270017921e95",text:'General',category_id:"5feaf4f01a99270017921e96"
*/

export const SearchResult = (props) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const goBack = () => {
        props.navigation.goBack();
    };
    return (
        <ScrollView showsVerticalScrollIndicator={false} style={{backgroundColor: AppStyles.body_bg_color_5}}>
            <LinearGradient colors={AppStyles.gradiant_color_1} style={style.header}>
                <AppHeader style={{backgroundColor: 'tranperant'}} headerText={'Help Center'}
                           leftIcon={{icon: 'Back', action: goBack}}/>
                {/*<View style={style.searchContianer}>*/}
                {/*    <Text size={6} style={{color:AppStyles.base_color_10}}>{t('HelpCenter.messages.1')}</Text>*/}
                {/*    <InputField placeholder={t('general.search')} onFocusOut={Search} onFocus={()=>openSearch(true)} name={'search'} onChange={Search} style={{marginTop:10}}/>*/}
                {/*</View>*/}
            </LinearGradient>
            <View>
                <Text style={{color: 'red'}}></Text>
                <Text style={{color: 'red'}}></Text>
            </View>
            <Footer/>
            }
        </ScrollView>
    );
};
