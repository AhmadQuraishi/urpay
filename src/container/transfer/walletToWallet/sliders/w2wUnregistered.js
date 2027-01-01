import getTestId from 'urpay/utils/getTestId';
import {StyleSheet, View} from 'react-native';
import IconsV2 from '../../../../components/IconsV2';
import TextV2 from '../../../../components/TextV2';
import ButtonV2 from '../../../../components/ButtonV2';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {Util} from 'urpay/utils';
import {useSelector} from 'react-redux';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

export const W2WUnregistered = ({closeModal, action}) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const userWallets = useSelector(getUserWallets);

  return (
    <View
      {...getTestId('View.a0122ce9-9721-4df5-9872-5d3fe4d43db2')}
      style={styles.mainContainer}>
      <View
        {...getTestId('View.e62cb089-4942-46fb-83f2-29f534c6c2b1')}
        style={styles.iconContainer}>
        <IconsV2
          {...getTestId('IconsV2.06369584-6884-492b-bee0-563521424dcb')}
          name={'information'}
          fill={AppStylesV2.content_negative}
          width={80}
          height={80}
        />
      </View>
      <TextV2
        {...getTestId('TextV2.42d96a2b-050d-4fc8-898c-08e388244303')}
        style={{marginHorizontal: 32}}
        size={24}
        weight={'regular'}
        align={'center'}
        color={AppStylesV2.content_heading}>
        {t('W2W.NonRegistered.Title')}
      </TextV2>
      <TextV2
        {...getTestId('TextV2.8e0ebfaa-fbcb-4b11-b822-88b62287508f')}
        style={styles.textSubTitle}
        size={16}
        weight={'light'}
        align={'center'}
        color={AppStylesV2.content_paragraph}>
        {t(
          userWallets[0].tier === Util.Constants.TIERS_LIST.VISITOR
            ? 'W2W.NonRegistered.VisitorDescription'
            : 'W2W.NonRegistered.Description'
        )}
      </TextV2>
      <View style={{alignSelf: 'stretch'}}>
        <ButtonV2
          {...getTestId('ButtonV2.d2c13d5c-c2d6-4401-a03a-0ed3e06fff41')}
          type={'secondary'}
          action={closeModal}
          containerStyle={styles.button}
          size={'large'}
          label={t('W2W.NonRegistered.SecondaryButton')}
        />
        {userWallets[0].tier !== Util.Constants.TIERS_LIST.VISITOR && (
          <ButtonV2
            {...getTestId('ButtonV2.14bfc6e9-5c32-41b1-badc-6c330ae537a6')}
            action={action}
            containerStyle={[styles.button, {marginTop: 14}]}
            size={'large'}
            label={t('W2W.NonRegistered.PrimaryButton')}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 32,
  },
  textSubTitle: {paddingHorizontal: 32, marginTop: 15, marginBottom: 32},
  iconContainer: {
    marginBottom: 32,
  },
  mainContainer: {
    flex: 1,
    height: 470,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
});
