import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View, StyleSheet} from 'react-native';
import Icon from '../../../components/IconsV2';
import Text from '../../../components/TextV2';
import Button from '../../../components/ButtonV2';
import {useTranslation} from 'react-i18next';
import {AmountCurrency} from '../../../components/AmountCurrency';
import {getCurrencyVal} from '../Functions';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const LiabilityData = React.memo(
  ({data, customStyle, containerStyle, onPress}) => {
    const {AppStylesV2} = useTheme();
    const styles = useStyle(style);
    const {t} = useTranslation();
    const currency = getCurrencyVal(data?.currency, t);
    return (
      <View
        {...getTestId('View.c4d9505a-3f39-4561-a300-83b1b5c3ba0b')}
        style={[
          styles.container,
          containerStyle,
          customStyle.withBorder ? styles.borderStyle : null,
        ]}>
        <View
          {...getTestId('View.77f49eb8-b8f0-43c6-bd1d-e525758e7fd4')}
          style={styles.innerContainer}>
          <View
            {...getTestId('View.22f98889-0ea5-464e-83b0-3350215c53de')}
            style={styles.iconContainer(customStyle?.backGroundColor)}>
            <Icon
              {...getTestId('Icon.a63dbe84-e047-4df0-a708-8a6f9a31f737')}
              name={data.icon}
              width={18}
              height={18}
              fill={AppStylesV2.content_inverted}
            />
          </View>
          <View
            {...getTestId('View.d61f392c-3a5f-40a9-83d0-9e35482bedd9')}
            style={{justifyContent: 'flex-start'}}>
            <Text
              {...getTestId('Text.653f24ab-4e4a-452c-93d2-2da8d337c607')}
              size={14}
              style={{marginBottom: 6}}
              color={AppStylesV2.content_paragraph}>
              {data.title}
            </Text>
            <AmountCurrency
              {...getTestId(
                'AmountCurrency.1a4eb170-b308-424e-bde9-dba7ab9b1da0'
              )}
              currency={currency}
              amount={data.amount}
              amountColor={AppStylesV2.content_heading}
              currencyColor={AppStylesV2.content_heading}
              currencyStyle={styles.currencyStyle}
              amountStyleStyle={styles.amountStyle}
              amountSize={14}
              currencySize={10}
            />
          </View>
        </View>
        <Button
          type="secondary"
          label={t('ViewAll.Button')}
          cornerRadius={8}
          fontStyle={{fontSize: 12}}
          size={'medium'}
          style={styles.buttonStyle}
          action={() => onPress()}
        />
      </View>
    );
  }
);

export default LiabilityData;

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      alignSelf: 'stretch',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
      paddingBottom: 16,
    },
    borderStyle: {
      borderBottomColor: AppStylesV2.opacity_light_grey,
      borderBottomWidth: 1,
    },
    innerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    iconContainer: (backGroundColor) => {
      return {
        height: 32,
        width: 32,
        backgroundColor: backGroundColor,
        marginRight: 8,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
      };
    },
    buttonStyle: {
      borderRadius: 8,
      height: 34,
      padding: 10,
      width: 80,
    },
    currencyStyle: {
      fontWeight: 'normal',
      marginBottom: 1,
    },
    amountStyle: {
      fontWeight: 'normal',
    },
  });
