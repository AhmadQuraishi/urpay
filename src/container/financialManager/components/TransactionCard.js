import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {StyleSheet, View, TouchableOpacity} from 'react-native';
import Text from '../../../components/TextV2';
import {Avatar} from '../../../components/Avatar';
import {AmountCurrency} from '../../../components/AmountCurrency';
import {Util} from 'urpay/utils';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';

type Props = {
  casrdStyle?: *,
  disable?: boolean,
};

const TransactionCard = React.memo((props: Props) => {

  const {AppStylesV2} = useTheme()
  const styles = useStyle(style)
  const {casrdStyle, onPress, data} = props;
  const handlePress = () => {
    onPress && onPress(data);
  };
  const isCredit = data?.isCredit;
  const indication = isCredit ? '+' : '-';
  return (
    <TouchableOpacity
      {...getTestId('TouchableOpacity.ee15fbcb-d87d-4e90-b453-9d699cc593f7')}
      activeOpacity={0.7}
      disabled={props?.disable}
      style={[styles.Card, casrdStyle]}
      onPress={handlePress}>
      <View
        {...getTestId('View.284cdb05-c747-4742-9883-7cb3cff34a65')}
        style={styles.iconContainer}>
        <Avatar
          type={data?.avatar?.type}
          name={data?.avatar?.name}
          size={42}
          bgColor={data?.avatar?.bgColor}
          color={
            data?.avatar?.type === 'text'
              ? AppStylesV2.content_inverted
              : 'transparent'
          }
          need2Chars={true}
        />
      </View>
      <View
        {...getTestId('View.f6c47992-7ce2-4f0b-b60b-7961b7880ba8')}
        style={styles.contentContainer}>
        <View
          {...getTestId('View.d2985fb6-e86c-4f1f-96ce-c41902fbefb6')}
        >
          <Text
            {...getTestId('Text.3d8ee677-b0a9-477d-8b6d-db006d973b22')}
            size={'16'} style={{marginBottom: 4}}
          >
            {data?.title}
          </Text>
          <Text
            {...getTestId('Text.5a572385-bec5-4dda-8eef-a63c99a075ae')}
            size={'12'} color={AppStylesV2.content_paragraph}
          >
            {data?.transactionDate}
          </Text>
        </View>
        <View
          {...getTestId('View.e485d014-c990-45a8-b6b8-0f9157d39fab')}
          style={styles.amountContainer}
        >
          <Text
            {...getTestId('Text.e793d4ff-a7a3-4af2-9b18-19b05126731f')}
            size={'18'}
            color={
              isCredit ? AppStylesV2.content_positive : AppStylesV2.content_negative
            }>
            {indication}
          </Text>
          <AmountCurrency
            {...getTestId('AmountCurrency.fc01e1cf-ce59-4f2f-888f-98dbeb2643e7')}
            currency={data?.currency}
            amount={data?.amount}
            amountColor={
              isCredit ? AppStylesV2.content_positive : AppStylesV2.content_negative
            }
            currencyColor={
              isCredit ? AppStylesV2.content_positive : AppStylesV2.content_negative
            }
            currencyStyle={{fontWeight: 'normal', marginBottom: 2}}
            amountStyleStyle={{fontWeight: 'normal'}}
            amountSize={18}
            currencySize={12}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
});

export default TransactionCard;

const style = AppStylesV2 => StyleSheet.create({
  Card: {
    alignSelf: 'stretch',
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginBottom: 8,
    marginTop: 16,
  },
  iconContainer: {
    marginRight: 8,
  },
  dummyIcon: {
    height: 42,
    width: 42,
    backgroundColor: AppStylesV2.secondary_yellow,
    borderRadius: 21,
  },
  contentContainer: {
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: Util.Functions.GetDeviceDimensions().width - 82,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderColor: AppStylesV2.background_gray_10,
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
