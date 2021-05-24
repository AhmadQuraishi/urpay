import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {TouchableWithoutFeedback, View} from 'react-native';
import style from './style';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import Icon from '../../components/Icons';

export const Question = (props) => {
  const {t} = useTranslation();
  const {item} = props;
  const [Answer, setshowanswer] = React.useState(false);

  return (
    <>
      <TouchableWithoutFeedback onPress={() => setshowanswer(!Answer)}>
        <View style={style.questionContainer}>
          <Text
            style={{color: AppStyles.base_color_3, maxWidth: '90%'}}
            weight={'bold'}
            size={5}>
            {item.question.text.en}
          </Text>
          <Icon name={'DownArrow'} width={10} height={10} fill={'black'} />
        </View>
      </TouchableWithoutFeedback>
      {Answer && (
        <View style={style.answerContainer}>
          <Text
            style={{color: AppStyles.base_color_4}}
            weight={'light'}
            size={5}>
            {item.answer.text.en}
          </Text>
        </View>
      )}
    </>
  );
};
