import * as React from 'react';
import {Dimensions, View, TouchableOpacity, ScrollView, FlatList,Image} from 'react-native';
import {AppStyles} from '../../App.style';
import Text from '../../components/Text';
import style from './style'
import {useTranslation} from 'react-i18next';

export const Articles = (props) => {
    const {t} = useTranslation();
    return (
        <View style={style.articlesContainer}>
            <View style={style.labelsContainer}>
                <Text style={style.Label} weight={'bold'} size={4}>{t('helpCenter.articles')}</Text>
                <TouchableOpacity onPress={()=>props.OnPressViewAll('Articles')}>
                    <Text style={style.viewAllLabel} weight={'bold'} size={4}>{t('general.viewAll')}</Text>
                </TouchableOpacity>
            </View>
            <ScrollView horizontal>
                <FlatList
                    data={props.data}
                    horizontal={false}
                    numColumns={props.data.length/2}
                    renderItem={({item}) => (
                        <View style={{marginRight: 10, marginBottom: 15}}>
                            <ArticlesCard item={item}/>
                        </View>
                    )}
                    keyExtractor={(item) => item}
                />
            </ScrollView>
        </View>
        )
}

 const ArticlesCard = (props) => {
    const {item} = props
    //let image = `http://localhost:1337${item.cover.url}`
    const _deviceWidth = Dimensions.get('window').width;
    const _cardWidth = _deviceWidth /2.7;
    return (
        <TouchableOpacity style={{textAlign:'center',width: _cardWidth,alignItems:'center'}}>
        <View
            style={[
                style.container,
                {
                    width: _cardWidth,
                    height: _cardWidth - 70,
                    backgroundColor:AppStyles.body_bg_color_2//'transparent',
                    // justifyContent:'center',
                    // alignItems:'flex-end'
                },
            ]}>
            {/*<Image source={{uri:image}} style={{ width:_cardWidth,*/}
            {/*    height:_cardWidth-70,resizeMode:'cover'}}/>*/}
        </View>
            <Text style={{color:AppStyles.base_color_3,marginTop:5}} weight={'bold'} size={0}>{item}</Text>
        </TouchableOpacity>
    );
};
