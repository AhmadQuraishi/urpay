import React from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import {Avatar} from 'src/components/Avatar';
import Text from 'src/components/TextV2';
import TextV2 from 'src/components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'urpay/utils';
import {getBankImageFromCode, getContactLabel} from '../../utils';
import {BENEFICIARIES_TYPE} from '../../constants';
import {PageDivider} from 'src/components/PageDivider';
import {PageSpace} from 'urpay/components';

export const Beneficiary = ({item, onPress, type}) => {
  const {AppStylesV2} = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={styles.container}>
      <Avatar
        type={item.img ? 'img' : 'text'}
        name={item.accountHolderName ?? item.fullName}
        size={42}
        bgColor={Util.Functions.GetNameBgColor(
          item.accountHolderName ?? item.fullName
        )}
        secondaryIcon={
          type === BENEFICIARIES_TYPE.URPAY
            ? {
                type: 'icon',
                name: 'URPayLogoCircle',
                borderColor: AppStylesV2.background_default,
                height: 16,
                width: 16,
              }
            : type === BENEFICIARIES_TYPE.INTERNATIONAL
              ? {
                  type: 'flag',
                  name: item.countryCode,
                  borderColor: AppStylesV2.background_default,
                  size: 16,
                }
              : type === BENEFICIARIES_TYPE.LOCAL
                ? {
                    type: 'img',
                    name: getBankImageFromCode(item?.bank?.bankCode),
                    borderColor: AppStylesV2.background_default,
                    bgColor: AppStylesV2.background_default,
                    size: 16,
                    isLocalImg: true,
                  }
                : null
        }
      />
      <View style={styles.content}>
        <PageSpace size={15} />
        <TextV2 size="16" align="left">
          {item.accountHolderName ?? item.fullName}
        </TextV2>
        <Text
          numberOfLines={1}
          size="12"
          align="left"
          color={AppStylesV2.content_paragraph}>
          {getContactLabel({item, type})}
        </Text>
        <PageSpace size={15} />
        <PageDivider />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  content: {
    flex: 1,
  },
});
