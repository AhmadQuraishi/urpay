// @flow

import type {Node} from 'react';

import Clipboard from '@react-native-clipboard/clipboard';
import {PageSpace} from '../../../components/PageSpace/pageSpace.tsx';
import QRCode from '../../../components/QRCodeV2';
import Text from '../../../components/TextV2/TextV2';
import {LinkField} from '../components/LinkField';
import {ReferralCodeField} from '../components/ReferralCodeField';
import {ShareButton} from '../components/ShareButton';
import {TermsModal} from '../components/TermModal';

import React, {Fragment, useCallback, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View, ActivityIndicator} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import getTestId from 'urpay/utils/getTestId';
import type {SliderRefProps} from '../../transactions.list/accountListDetails/index.type';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle.js';
import {AmountCurrency} from 'src/components/AmountCurrency/index.js';

type Props = {
  onShareLink?: () => void,
  link?: string,
  isKidAccount: boolean,
  referralCode: string | null,
  copyReferralCode: () => void,
  users: {amount: number, count: number},
};

export const InviteFriendsTab = ({
  onShareLink,
  link,
  isKidAccount,
  referralCode,
  copyReferralCode,
  users,
}: Props): Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const [isTncVisible, setTncVisible] = useState(false);

  const modalRef = useRef<SliderRefProps>(null);

  const copyItem = () => {
    Clipboard.setString(link);
    dispatch(SetToast(t('InviteFriend.linkCopied'), 'success'));
  };

  const textLabel = useCallback(
    (labelValue: string) =>
      t(`Referral.${isKidAccount ? 'KidRef' : 'AdultRef'}.${labelValue}`),
    [isKidAccount]
  );

  const showModal = () => setTncVisible(true);

  return (
    <Fragment>
      <View
        {...getTestId('View.0b1138bd-b571-4dbd-8a47-7332397c7496')}
        style={styles.container}>
        {link ? (
          <QRCode
            {...getTestId('QRCode.26b776c9-bcc9-4c4d-9ba8-147887cd316a')}
            containerStyle={styles.qrCode}
            data={link}
            pieceSize={5}
          />
        ) : (
          <View style={[styles.qrCode, styles.center]}>
            <ActivityIndicator animating />
          </View>
        )}
      </View>
      <View
        {...getTestId('View.483ab31b-bba3-4c89-a90d-96b4acd26d85')}
        style={styles.infoContainer}>
        <Text
          {...getTestId('Text.c575a81f-33e2-4650-b495-164dda3b3319')}
          size="20"
          weight="bold">
          {textLabel('Title')}
        </Text>
        <Text
          {...getTestId('Text.afb6e165-2965-46a9-afd4-5151f3557dd5')}
          size="14"
          weight="regular"
          align="center"
          color={AppStylesV2.content_paragraph}>
          {textLabel('Description')}
        </Text>
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.2659e4a1-d5e1-48e5-a0f2-78a055a3be4e'
          )}
          onPress={showModal}>
          <Text
            {...getTestId('Text.6646febb-8eac-479d-991c-3b5c62dd7d83')}
            size="14"
            weight="regular"
            align="center"
            color={AppStylesV2.primary}>
            {t('TNC.Button')}
          </Text>
        </TouchableOpacity>
        <PageSpace size={6} />
        <LinkField
          {...getTestId('LinkField.e1b240b4-3ff2-43cb-a318-9bfce1e324a6')}
          copyLink={copyItem}
          link={link}
          label={t('Referral.Link.Label2')}
        />

        <ReferralCodeField
          {...getTestId(
            'ReferralCodeField.9d4a54bb-7f36-4c6a-bf8c-043a8d1873d7'
          )}
          copyReferralCode={copyReferralCode}
          referralCode={referralCode}
          title={t('Referral.Link.Label3')}
        />

        <ShareButton
          {...getTestId('ShareButton.eae163d5-2448-4451-a2d0-5f70a8212cbb')}
          onShare={onShareLink}
          link={link}
          title={t('Share.Button')}
        />
        <View
          {...getTestId('View.13b1b56c-2faa-46db-b58a-6055e71611d8')}
          style={styles.amountContainer}>
          <Text
            {...getTestId('Text.0ceff44d-f446-403b-8dbb-e41f7a6d9558')}
            color={AppStylesV2.content_body}
            size="12"
            weight={'bold'}
            style={styles.textMarginBottom}>
            {textLabel('Label2')}
          </Text>

          <AmountCurrency
            amount={users?.amount || 0}
            currency={t('general.sar')}
            currencySize={28}
            amountSize={36}
            amountColor={AppStylesV2.content_heading}
            currencyColor={AppStylesV2.content_heading}
          />

          <Text
            {...getTestId('Text.7876fa59-e42a-449d-b40b-f41cf5a7f2f3')}
            size="14"
            style={styles.textMarginTop}
            weight="bold">
            {t(`Referral.${isKidAccount ? 'KidRef' : 'AdultRef'}.Label3`, {
              value: users?.count || 0,
            })}
          </Text>
        </View>
      </View>
      <TermsModal
        {...getTestId('TermsModal.09b61484-8364-4e50-96da-09e6d71f8ae6')}
        onVisibilityChange={setTncVisible}
        visible={isTncVisible}
      />
    </Fragment>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      width: '100%',
      alignItems: 'center',
      paddingVertical: 16,
    },
    center: {justifyContent: 'center', alignItems: 'center'},
    qrCode: {
      width: 160,
      height: 160,
    },
    iconStyle: {
      marginTop: 20,
    },
    infoContainer: {
      width: '100%',
      alignItems: 'center',
      gap: 10,
    },
    amountContainer: {
      borderRadius: 16,
      alignItems: 'center',
      justifyContent: 'space-evenly',
      padding: 24,
      backgroundColor: AppStylesV2.background_light,
      marginTop: 24,
      marginBottom: 36,
      width: '100%',
    },
    textMarginBottom: {
      marginBottom: 10,
    },
    textMarginTop: {
      marginTop: 20,
    },
  });
