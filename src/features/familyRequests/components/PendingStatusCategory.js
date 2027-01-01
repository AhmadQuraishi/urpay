//@flow

import {useNavigation, useRoute} from '@react-navigation/core';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import {useDispatch} from 'react-redux';
import getTestId from 'urpay/utils/getTestId';
import Button from '../../../components/ButtonV2';
import {PageSpace} from '../../../components/PageSpace/pageSpace';
import type {Node} from 'react';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  handleAcceptRequest: () => Promise<void>,
  handleReject: () => void,
  handleCancelRequest: () => Promise<void> | void,
  isKidAccount: boolean,
};

export const PendingStatusCategory = ({
  handleAcceptRequest,
  handleReject,
  handleCancelRequest,
  isKidAccount,
}: Props): Node => {
  const styles = useStyle(style);
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {params} = useRoute();

  const {id, selectedTabIndex, onRefreshRequest} = params || {};

  if (isKidAccount) {
    return (
      <View
        {...getTestId('View.77dddf27-0baf-4781-8108-f5c5fc2cb184')}
        style={styles.cancelButton}>
        <Button
          {...getTestId('Button.6b964ffc-b276-44ca-a648-df9fd96b022c')}
          label={t('CancelRequest.Button')}
          action={handleCancelRequest}
          type="primary"
        />
      </View>
    );
  }

  return (
    <View
      {...getTestId('View.16f77b60-1a68-4c7d-955a-a3f42b52fb70')}
      style={styles.button}>
      <Button
        {...getTestId('Button.7976c90b-b72b-4dc8-8a44-972d31200705')}
        label={t('Reject.Button')}
        action={handleReject}
        type="secondary"
      />
      <PageSpace
        {...getTestId('PageSpace.1d3e2a75-4c94-4405-aef2-3b8f5a2a6be8')}
        size={13}
      />
      <Button
        {...getTestId('Button.c862e1fe-3aee-4df6-9101-505f3a252579')}
        label={t('Approve.Button')}
        action={handleAcceptRequest}
        type="primary"
      />
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.background_default,
      flex: 1,
    },
    tag: {
      padding: 6,
      alignSelf: 'center',
    },
    cardContainer: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
    button: {
      paddingHorizontal: AppStylesV2.page_padding,
      flex: 0.25,
      backgroundColor: AppStylesV2.background_default,
    },
    cancelButton: {
      paddingHorizontal: AppStylesV2.page_padding,
      flex: 0.13,
      backgroundColor: AppStylesV2.background_default,
    },
  });
