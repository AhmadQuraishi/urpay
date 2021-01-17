import * as React from 'react';
import {Dimensions, View, TouchableOpacity, ScrollView} from 'react-native';
import style from './style';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import {useTranslation} from 'react-i18next';
import axios from 'axios';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast'
import {useDispatch} from 'react-redux';


export const Categories = (props) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    let [Cat,setCategory] = React.useState(null)
    const [activeIndex,setActive] = React.useState(0)
    const [loading,setloading] = React.useState(false)

    React.useEffect(()=> {
        let array = []
        axios.get('https://pwd-strapi.herokuapp.com/short-texts?model=category')
            .then((response) =>{
                response.data.map((category) => {
                    array.push({id:category.category.id,name:category.text.en})
                })
                setCategory(array)
            }).catch(err => console.log(err))
    },[])

    const getCategories = React.useCallback(() => {
        return new Promise(async (resolve, reject) => {
            try {
                setloading(true);
                let array=[]
                let response = await API.API_Calls.HelpCenter.getCategories({});
                if (response.withError === true) {
                    setloading(false);
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    return;
                }
                //         response.body.map((category) => {
                //             array.push({id:category.category.id,name:category.text.en})
                //         })
                // setCategory(array)
                console.log(response.body)
                setloading(false)
                resolve();
            } catch (e) {
                setloading(false);
                reject();
            }
        });
    }, []);

    function setCategoryActive(index,id){
        setActive(index)
        getData(id)
    }

    const getData= (id) => {
        axios.get(`https://pwd-strapi.herokuapp.com/contents?contentType=QS&category=${id}`)
            .then((response) =>{
                props.setapiData(response.data)
            }).catch(error => console.log("CATSEARCH",error))
    }

    return (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {(Cat==null)?<ActivityIndicator/>:
            <View style={{ flexDirection: 'row'}}>
                {Cat.map((category, index) => {
                    return (
                        <CategoryCards setCategory={()=>setCategoryActive(index,category.id)} activeindex={activeIndex} index={index}
                                      item={category.name}/>
                    )
                })}
            </View>}
        </ScrollView>
    );
};

 const CategoryCards = (props) => {
    const {item} = props
    const _deviceWidth = Dimensions.get('window').width;
    const _cardWidth = _deviceWidth /4;
const a = () => {
    props.setCategory(props.index)
}
    return (
        <TouchableOpacity
            onPress={a}
            style={[
                style.CATcontainer,
                {
                    minWidth: _cardWidth-15,
                    height: _cardWidth - 63,
                },
                props.activeindex===props.index ? style.active : style.inactive
            ]}>
            <Text size={3} weight={'bold'} style={{color:props.activeindex===props.index ? AppStyles.base_color_9:AppStyles.base_color_3}}>{item}</Text>
        </TouchableOpacity>
    );
};
