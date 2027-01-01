import getTestId from 'urpay/utils/getTestId';
import {StyleSheet, View} from 'react-native';
import IconsV2 from '../../../../components/IconsV2';
import TextV2 from '../../../../components/TextV2';
import ButtonV2 from '../../../../components/ButtonV2';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {Util} from 'src/util';
import {useTheme} from 'src/Theme/useTheme';

export const W2WInsufficientBalance = ({
  closeModal,
  action,
  remainingBalance,
}) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();

  return (
    <View
      {...getTestId('View.9a4cb8d6-daef-4808-bfbe-de9d1a9c1416')}
      style={styles.mainContainer}>
      <View
        {...getTestId('View.a3899786-0833-43dc-8970-e22b948e2877')}
        style={styles.iconContainer}>
        <IconsV2
          {...getTestId('IconsV2.c4b05dd6-a7d2-415a-bce5-d989d0599b6e')}
          name={'money-add'}
          width={80}
          height={80}
        />
      </View>
      <TextV2
        {...getTestId('TextV2.3bccd8cb-1461-47c8-8ba4-1dfbdfd725e9')}
        style={{marginHorizontal: 32}}
        size={24}
        weight={'regular'}
        align={'center'}
        color={AppStylesV2.content_heading}>
        {t('general.insufficient')}
      </TextV2>
      <TextV2
        {...getTestId('TextV2.672d75f8-66cd-4c05-8b0c-2a780e724d0d')}
        style={styles.textSubTitle}
        size={16}
        weight={'light'}
        align={'center'}
        color={AppStylesV2.content_paragraph}>
        {t('FamilyWallets.NoBalance.Description', {
          num: Util.Functions.MoneyFormat(remainingBalance),
        })}
      </TextV2>
      <ButtonV2
        {...getTestId('ButtonV2.7c44679e-0938-4b91-8b97-3d26dcd58bf4')}
        type={'secondary'}
        action={closeModal}
        containerStyle={styles.button}
        size={'large'}
        label={t('EditAmount.Button')}
      />
      <ButtonV2
        {...getTestId('ButtonV2.c19a0ae2-070e-4c9e-9e81-d3a638e19822')}
        action={action}
        containerStyle={styles.button}
        size={'large'}
        label={t('AddMoney.Button')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  button: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 32,
    marginVertical: 8,
    alignSelf: 'stretch',
  },
  textSubTitle: {paddingHorizontal: 32, marginTop: 15, marginBottom: 32},
  iconContainer: {
    marginBottom: 32,
    alignSelf: 'center',
  },
});
