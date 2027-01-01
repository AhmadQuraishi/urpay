import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import styles from './style';
import Text from '../../components/Text';
import {ListItem} from '../../components/MenuListItem';
import languageUtil from 'urpay/utils/languageUtil';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export const Question = (props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t, i18n} = useTranslation();
  const {item} = props;
  const [Answer, setshowanswer] = React.useState(false);

  return (
    <>
      <ListItem
        index={props.index}
        {...getTestId('ListItem.117ee742-b950-4160-a80f-609a5440e45f')}
        type={'arrow'}
        text={languageUtil.translate(item?.question?.text)}
        containerStyle={{paddingRight: 10}}
        onPress={() => setshowanswer(!Answer)}
        textStyle={{width: 250}}
      />
      {Answer && (
        <View
          {...getTestId(
            'View.4312935e-9da9-4ba5-925e-6b18d135a94c.' + props.index
          )}
          style={style.answerContainer}>
          <Text
            {...getTestId(
              'Text.31e4afe5-a007-4a06-bdd1-fb74ee4b1338.' + props.index
            )}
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
