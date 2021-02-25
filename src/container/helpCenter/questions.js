import * as React from 'react';
import {FlatList, TouchableOpacity, TouchableWithoutFeedback, View} from 'react-native';
import style from './style';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import Icon from '../../components/Icons';
import {useTranslation} from 'react-i18next';

export const Questions = (props) => {
    const {t} = useTranslation();
    return (
        <>
            <View style={style.questionsTitle}>
                <View style={style.labelsContainer}>
                    <Text style={style.Label} weight={'bold'} size={4}>{t('helpCenter.messages.2')}</Text>
                    <TouchableOpacity onPress={() => props.OnPressViewAll('FAQ')}>
                        <Text style={style.viewAllLabel} weight={'bold'} size={4}>{t('general.viewAll')}</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <FlatList
                data={props.data}
                horizontal={false}
                renderItem={({item}) => (
                    <Question item={item}/>
                )}

                keyExtractor={(item) => {
                    item.id;
                }}
            />
        </>
    );
};

export const Question = (props) => {
    const {t} = useTranslation();
    const {item} = props;
    const [Answer, setshowanswer] = React.useState(false);
    return (
        <>
            <TouchableWithoutFeedback onPress={() => setshowanswer(!Answer)}>
                <View style={style.questionContainer}>
                    <Text style={{color: AppStyles.base_color_2, maxWidth: '90%'}} weight={'bold'}
                          size={5}>{item.question.text.en}</Text>

                    <Icon name={'DownArrow'} width={10} height={10} fill={'black'}/>
                </View>
            </TouchableWithoutFeedback>
            {
                Answer &&
                <View style={style.answerContainer}>
                    <Text style={{color: AppStyles.base_color_4}} weight={'light'} size={5}>{item.answer.text.en}</Text>
                </View>
            }
        </>

    );
};
