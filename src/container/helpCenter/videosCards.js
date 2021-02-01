import * as React from 'react';
import {Dimensions, View, TouchableOpacity, ScrollView, FlatList} from 'react-native';
import style from './style';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import {useTranslation} from 'react-i18next';

export const Videos = (props) => {
    const {t} = useTranslation();
    return (
        <View style={style.videosContainer}>
            <View style={style.labelsContainer}>
                <Text style={style.Label} weight={'bold'} size={4}>{t('helpCenter.videos')}</Text>
                <TouchableOpacity onPress={()=>props.OnPressViewAll('Videos')}>
                    <Text style={style.viewAllLabel} weight={'bold'} size={4}>{t('general.viewAll')}</Text>
                </TouchableOpacity>
            </View>
            <ScrollView horizontal>
                <FlatList
                    data={props.data}
                    horizontal={false}
                    numColumns={props.data.length / 2}
                    renderItem={({item}) => (
                        <View style={{marginRight: 10, marginBottom: 15}}>
                            <VideosCard item={item}/>
                        </View>
                    )}
                    keyExtractor={(item) => item}
                />
            </ScrollView>
        </View>
    )
};

export const VideosCard = (props) => {
    const {item} = props
    const _deviceWidth = Dimensions.get('window').width;
    const _cardWidth = _deviceWidth /2.3;
    return (
        <TouchableOpacity
            style={[
                style.container,
                {
                    minWidth: _cardWidth,
                    height: _cardWidth-40,
                    backgroundColor:AppStyles.body_bg_color_3
                },
            ]}>
            <Text size={3} weight={'bold'} style={{color:AppStyles.base_color_9}}>{item}</Text>
        </TouchableOpacity>
    );
}
