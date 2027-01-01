import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {
  FlatList,
  I18nManager,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import styles from './style';
import Text from '../../components/Text';
import Icon from '../../components/Icons';
import {useTranslation} from 'react-i18next';
import languageUtil from 'urpay/utils/languageUtil';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export const Questions = (props) => {
  const style = useStyle(styles);
  const {t} = useTranslation();

  return (
    <>
      <View
        {...getTestId('View.1d559b7a-916d-47af-8517-a5e185e6154c')}
        style={style.questionsTitle}>
        <View
          {...getTestId('View.95fe2e29-5cc9-4a6f-a446-5e17deca14da')}
          style={style.labelsContainer}>
          <Text
            {...getTestId('Text.56e3a2fe-06c6-482e-bd09-03aa096316b3')}
            style={style.Label}
            weight={'bold'}
            size={4}>
            {t('helpCenter.messages.2')}
          </Text>
          <TouchableOpacity
            {...getTestId(
              'TouchableOpacity.ad2a1a08-d532-49ac-be6d-b9a94601f6dc'
            )}
            onPress={() => props.OnPressViewAll('FAQ')}>
            <Text
              {...getTestId('Text.5d0f5f54-277e-4397-8851-cd40007fad92')}
              style={style.viewAllLabel}
              weight={'bold'}
              size={4}>
              {t('general.viewAll')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <FlatList
        {...getTestId('FlatList.13ed20a5-2a4e-45fa-9e9d-229a068bf36b')}
        data={props.data}
        horizontal={false}
        renderItem={({item}) => (
          <Question
            {...getTestId('Question.26e979eb-0265-45a8-b1e1-3c794e3a9841')}
            item={item}
          />
        )}
        keyExtractor={(item) => {
          item.id;
        }}
      />
    </>
  );
};

export const Question = (props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t, i18n} = useTranslation();
  const {item} = props;
  const [Answer, setshowanswer] = React.useState(false);
  return (
    <>
      <TouchableWithoutFeedback
        {...getTestId(
          'TouchableWithoutFeedback.5996c039-f625-4d47-a1f6-13a9ae688497'
        )}
        onPress={() => setshowanswer(!Answer)}>
        <View
          {...getTestId('View.1717015c-5417-4e55-9788-958610fff7ac')}
          style={style.questionContainer}>
          <Text
            {...getTestId('Text.e0919e1c-b726-4a44-912b-5a0b14ef66eb')}
            style={{color: AppStylesV2.content_body, maxWidth: '90%'}}
            weight={'bold'}
            size={5}>
            {languageUtil.translate(item?.question?.text)}
            {/* {i18n.language === 'en'
              ? item?.question?.text?.en
              : item?.question?.text?.ar} */}
          </Text>
          {I18nManager.isRTL ? (
            <Icon
              {...getTestId('Icon.bc82d549-2382-43f5-aea3-109ef33fb5e0')}
              name={'DownArrow'}
              width={10}
              height={10}
              fill={AppStylesV2.content_heading}
              style={{transform: [{rotateZ: '180deg'}]}}
            />
          ) : (
            <Icon
              {...getTestId('Icon.d4fb57da-dba0-4e1f-8660-6c9792e36aa3')}
              name={'Next'}
              width={10}
              height={10}
              fill={AppStylesV2.content_heading}
            />
          )}
        </View>
      </TouchableWithoutFeedback>
      {Answer && (
        <View
          {...getTestId('View.0cb0cc8a-057a-455e-828b-8accb297da37')}
          style={style.answerContainer}>
          <Text
            {...getTestId('Text.36837a40-cfe5-4ed4-bc3b-c9b39e4ddb42')}
            style={{color: AppStylesV2.content_paragraph}}
            weight={'light'}
            size={5}>
            {languageUtil.translate(item.answer.text)}
          </Text>
        </View>
      )}
    </>
  );
};
