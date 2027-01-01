import React from 'react';
import Text from 'src/components/TextV2/TextV2';
import getTestId from 'urpay/utils/getTestId';
import {useTranslation} from 'react-i18next';
import Description from './Description';
import Container from './Container';
import {StyleSheet} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';

const BasicContent = (props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();

  return (
    <Container {...props}>
      <Text
        {...getTestId('Text.7e9fc765-884f-4f79-9f43-1ae77833b7a5')}
        size={'46'}
        style={style.textStyle}
        color={AppStylesV2.content_inverted}>
        {props.title ?? t('SuccessMsg.Title')}
      </Text>
      {!!props.description && <Description description={props.description} />}
      {props.subTitleCardsSuccess && (
        <Text
          {...getTestId('Text.c43d76bc-6f4f-45be-8b23-4bfa7c49071a')}
          align={'center'}
          size={'16'}
          color={AppStylesV2.content_inverted}>
          {props.subTitleCardsSuccess}
        </Text>
      )}
    </Container>
  );
};

const style = StyleSheet.create({
  textStyle: {marginBottom: 20},
});

export default BasicContent;
