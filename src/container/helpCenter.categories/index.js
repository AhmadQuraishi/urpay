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

    React.useEffect(()=> {
        async function getCategories() {
            let array = [{name:'All',id:''}];
            try {
                let response = await API.API_Calls.HelpCenter.getCategories({});
                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    return;
                }
                response.body.map((category) => {
                    array.push({id:category.category,name:category.text.en});
                });
                setCategory(array);
            } catch (e) {
                console.log(e)
            }
        }
        getCategories()
    },[])


    const setCategories = async(index,id) => {
        await props.getDatabyCategory(id)
            setActive(index)
    }


    return (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {(Cat!==null)&&
                <View style={{ flexDirection: 'row'}}>
                    {Cat.map((category, index) => {
                        return (
                            <CategoryCards setCategories={setCategories} activeIndex={activeIndex} index={index}
                                          id={category.id} item={category.name}/>
                        )
                    })}
                </View>}
        </ScrollView>
    );
};

const CategoryCards = (props) => {
    const {item,setCategories,id,index,activeIndex} = props
    const _deviceWidth = Dimensions.get('window').width;
    const _cardWidth = _deviceWidth /4;


    return (
        <TouchableOpacity
            onPress={()=>setCategories(index,id)}
            style={[
                style.CATcontainer,
                {
                    minWidth: _cardWidth-15,
                    height: _cardWidth - 63,
                },
                activeIndex===index ? style.active : style.inactive
            ]}>
            <Text size={3} weight={'bold'} style={{color:activeIndex===index ? AppStyles.base_color_9:AppStyles.base_color_3}}>{item}</Text>
        </TouchableOpacity>
    );
};
