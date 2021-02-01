// @flow
import * as React from 'react';
import {
    View,
    ScrollView,
    TouchableWithoutFeedback,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {AppHeader} from '../../components/AppHeader';
import {AppStyles} from '../../App.style'
import Text from '../../components/Text'
import style from './style'
import InputField from '../../components/inputFields/TextInputField';
import {Categories} from '../HelpCenter.categories';
import {Footer} from '../helpCenter.footer';
import axios from 'axios';
import LinearGradient from "react-native-linear-gradient";
import Icon from '../../components/Icons';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import {ListView} from '../../components/ListView'
import {Util} from '../../util';
import {ActivityIndicator} from '../../components/ActivityIndicator';

const FAQList = (props) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const [search,openSearch] = React.useState(false)
    const [searchKey,setSearchKey]=React.useState()
    const [loading,setloading]=React.useState(true)
    const [apiData,setAPIData]=React.useState(null)
    const timeoutVar = React.useRef(null)
    const pageDetails = React.useRef<{ pageNumber: number, recordPerPage: number, numberOfRecords: null | number }>({
        pageNumber:0,
        recordPerPage:10,
        numberOfRecords:null,
    });

    React.useEffect(()=> {
        const {pageNumber} = pageDetails.current;
        getData(pageNumber)
    },[])

    const getData = async (pageNumber = 0) => {
        try {
              if (pageNumber === 0) {
                  setAPIData(null);
              }
                setloading(true);
                let response = await API.API_Calls.HelpCenter.getMostViewed({
                    lang:'en',
                    feild:'answer',
                    offset: pageNumber * 1,
                    limit:100,
                    sortingOrder:-1,
                    channels:Util.Constants.HELP_CENTER_CHANNELS.MERCHANT
                });
                if (response.withError === true) {
                    setloading(false);
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));

                    return;
                }
              pageDetails.current = {
                  ...pageDetails.current,
                  pageNumber: pageDetails.current.pageNumber + 1,
              };
                setAPIData(response.body)
                setloading(false)
            } catch (e) {
                setloading(false);
                return;
            }

    }

    const onLoadMore = async () => {
        return new Promise(async (resolve) => {
            const {numberOfRecords, pageNumber, recordPerPage} = pageDetails.current;
            if ((pageNumber * recordPerPage) >= 100) {
               resolve();
            } else
               {
                const newPageNumber = pageNumber + 1;
                await getData(newPageNumber);
                pageDetails.current = {...pageDetails.current, pageNumber: newPageNumber};
                resolve();
            }
        });

    };

    const onRefresh = async () => {
        return new Promise(async (resolve) => {
            //get list and start from page 0
            await getData(0);
            pageDetails.current = {...pageDetails.current, pageNumber: 1};
            resolve();
        });
    }

    const getDatabyCategory = (id) => {
        if (timeoutVar !== null){
            clearTimeout(timeoutVar.current)
        }
        setloading(true)
        timeoutVar.current = setTimeout(async () => {
            let array=[];
            try {
                let response = await API.API_Calls.HelpCenter.getFAQbyCategories(id);
                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    return;
                }
                array = response.body
                setAPIData(array)
                setloading(false)
            } catch (e) {
                dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
            }
        }, 1000);
    }

    const Search = (val) => {
        if (timeoutVar !== null){
            clearTimeout(timeoutVar.current)
        }
        timeoutVar.current = setTimeout(() => {
            if (val!==undefined) {
                if (val.length < 3) {
                    return
                }
                axios.get(`http://localhost:1337/contents?headerText_contains=How`)
                    .then((response) =>{
                        console.log(response.data[0].headerText.en)
                    }).catch(error => console.log(error))
            }
        }, 500);
    }

    const goBack = () => {
        props.navigation.goBack()
    }


    const itemRender = React.useCallback(({item}) => {
        return(
            <Question item={item}></Question>
    );
}, []);

    return (
        <>
    {/*{search ? <View style={{width: '100%', height: '100%', zIndex: 5}}>*/}
    {/*                <View style={{*/}
    {/*                    position: 'absolute',*/}
    {/*                    top: 0,*/}
    {/*                    backgroundColor: 'white',*/}
    {/*                    width: '100%',*/}
    {/*                    height: '100%',*/}
    {/*                }}></View>*/}
    {/*                <TouchableOpacity onPress={()=>openSearch(false)} style={style.searchResultContainer}>*/}
    {/*                    <Text style={{color: AppStyles.base_color_1}} weight={'light'} size={6}>reault number 1</Text>*/}
    {/*                </TouchableOpacity>*/}
    {/*            </View>*/}
    {/*            :*/}
            <LinearGradient colors={AppStyles.gradiant_color_1} style={style.header}>
                <AppHeader style={{backgroundColor:'tranperant'}} headerText={"Help Center"} leftIcon={{icon: "Back", action:goBack}}/>
                {/*<View style={style.searchContianer}>*/}
                {/*    /!*<Text size={6} style={{color:AppStyles.base_color_10}}>{t('helpCenter.messages.1')}</Text>*!/*/}
                {/*    /!*<InputField placeholder={t('general.search')} onFocusOut={Search} onFocus={()=>openSearch(true)} name={'search'} onChange={Search} style={{marginTop:10}}/>*!/*/}
                {/*</View>*/}
            </LinearGradient>
               <View style={style.categoriesContainer}>
                        <Categories getDatabyCategory={getDatabyCategory} />
                    </View>
            <ScrollView showsVerticalScrollIndicator={false} style={{backgroundColor:AppStyles.body_bg_color_5}}>
            {
                    loading ?
                        <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
                            <ActivityIndicator />
                        </View>
                        :
                        <>
                        <View style={style.mainContainer}>
                            <View style={style.questionsTitle}>
                                <View style={style.labelsContainer}>
                                    <Text style={style.Label} weight={'bold'} size={4}>{t('helpCenter.FAQ')}</Text>
                                </View>
                            </View>
                            <ListView data={apiData} isSectionList={false} onLoadMore={onLoadMore}
                                      renderComponent={itemRender}
                                      onRefresh={onRefresh}/>
                        </View>
                    <Footer/>
</>
                }
            </ScrollView>
            </>
    );
};

export default FAQList

const Question =(props) => {
    const {t} = useTranslation();
    const {item} = props
    const [Answer,setshowanswer] =React.useState(false)

    return (
        <>
            <TouchableWithoutFeedback onPress={()=>setshowanswer(!Answer)}>
                <View style={style.questionContainer}>
                    <Text style={{color:AppStyles.base_color_4,maxWidth:'90%'}} weight={'bold'} size={5}>{item.question.text.en}</Text>
                    <Icon name={'DownArrow'} width={10} height={10} fill={'black'}/>
                </View>
            </TouchableWithoutFeedback>
            {
                Answer &&
                <View style={style.answerContainer}>
                    <Text style={{color:AppStyles.base_color_4}} weight={'light'} size={5}>{item.answer.text.en}</Text>
                </View>
            }
        </>

    )
}


