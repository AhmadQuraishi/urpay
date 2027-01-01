import React from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import getTestId from 'urpay/utils/getTestId';
import Text from 'src/components/TextV2/TextV2';
import {AmountCurrency} from 'src/components/AmountCurrency';
import IconsV2 from 'src/components/IconsV2';
import Container from './Container';
import {useTheme} from 'src/Theme/useTheme';

const CustomContent = (props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();

  return (
    <Container {...props}>
      <Text
        {...getTestId('Text.7e9fc765-884f-4f79-9f43-1ae77833b7a5')}
        size={'42'}
        style={styles.mainText}
        color={AppStylesV2.content_inverted}>
        {props.title ?? t('SuccessMsg.Title')}
      </Text>
      <AmountCurrency
        {...getTestId('AmountCurrency.c77fc542-11c0-4cb5-922b-c4c922e671d8')}
        amountSize={50}
        currencySize={18}
        amountColor={AppStylesV2.content_secondary}
        amount={props.amount}
        currency={props.currency ?? t('general.sar')}
        currencyColor={AppStylesV2.content_secondary}
        currencyStyle={styles.amountCurrency}
      />
      <Text
        {...getTestId('Text.488315d7-0f91-48b6-8cb2-e7436985ae2e')}
        size={'14'}
        style={[styles.subText, props.descriptionStyle]}
        color={AppStylesV2.content_inverted}>
        {props.description ?? t('IntTransDetails.Label3')}
      </Text>
      <TouchableOpacity
        onPress={props.description2?.action}
        disabled={!props.description2?.action}>
        <View style={styles.viewStyle}>
          {props.description2?.icon && (
            <IconsV2
              name={props.description2?.icon}
              width={
                props?.description2?.iconSize
                  ? props?.description2?.iconSize
                  : 16
              }
              height={
                props?.description2?.iconSize
                  ? props?.description2?.iconSize
                  : 16
              }
              fill={AppStylesV2.content_secondary}
            />
          )}
          <Text
            {...getTestId('Text.488315d7-0f91-48b6-8cb2-e7436985ae2e')}
            size={
              props?.description2?.fontSize
                ? props?.description2?.fontSize
                : '14'
            }
            color={AppStylesV2.content_secondary}>
            {props.description2?.text}
          </Text>
        </View>
      </TouchableOpacity>
    </Container>
  );
};

const styles = StyleSheet.create({
  mainText: {marginBottom: 20},
  subText: {marginVertical: 5, marginTop: 20},
  amountCurrency: {marginBottom: 8, fontWeight: 'regular'},
  viewStyle: {flexDirection: 'row'},
});

export default CustomContent;
