import React from 'react';
import getTestId from 'urpay/utils/getTestId';
import {AmountCurrency} from 'src/components/AmountCurrency';
import Description from './Description';
import {useTranslation} from 'react-i18next';
import Text from 'src/components/TextV2/TextV2';
import Container from './Container';
import {StyleSheet, View} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';

const DefaultContent = (props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();

  return (
    <Container {...props}>
      <Text
        {...getTestId('Text.7e9fc765-884f-4f79-9f43-1ae77833b7a5')}
        size={'42'}
        style={[{marginBottom: 20, textAlign: 'center'}, props.titleTextStyles]}
        color={AppStylesV2.content_inverted}>
        {props.title ?? t('SuccessMsg.Title')}
      </Text>
      {!!props.subTitle && (
        <Text
          {...getTestId('Text.f9f084bf-68c5-49d9-9c6a-61b6adea6618')}
          size={'14'}
          style={{marginBottom: 10}}
          color={AppStylesV2.content_inverted}>
          {props.subTitle}
        </Text>
      )}
      {props.amount && (
        <AmountCurrency
          {...getTestId('AmountCurrency.c77fc542-11c0-4cb5-922b-c4c922e671d8')}
          amountSize={50}
          currencySize={32}
          amountColor={AppStylesV2.content_secondary}
          amount={props.amount}
          currency={props.currency ?? t('general.sar')}
          currencyColor={AppStylesV2.content_secondary}
          currencyStyle={{marginBottom: 8}}
        />
      )}
      {!!props.description && (
        <Description
          description={props.description}
          containerStyles={props.descriptionStyles}
        />
      )}
      {props.children && <View style={style.container}>{props.children}</View>}
    </Container>
  );
};

const style = StyleSheet.create({
  container: {
    marginTop: 20,
  },
});

export default DefaultContent;
