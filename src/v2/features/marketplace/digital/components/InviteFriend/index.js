// @flow

import React from 'react';
import {View} from 'react-native';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import IconsV2 from 'src/components/IconsV2';
import {TextV2} from 'src/components';
import ButtonV2 from 'src/components/ButtonV2';
import {useTranslation} from 'react-i18next';
import style from './styles';
import {useDispatch} from 'react-redux';
import API from 'src/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Util} from 'src/util';
import {useStyle} from 'src/Theme/useStyle';

// create props types
type Props = {
  height: number,
  ref: any,
  onInviteComplete?: () => void,
  onCancelComplete?: () => void,
  onClose: () => void,
};

export const InviteFriend = React.forwardRef((props: Props, ref) => {
  const styles = useStyle(style);
  const {height, onInviteComplete, onCancelComplete, onClose} = props;
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();

  const isEmpty = (str) => !str || str.trim().length === 0;

  const shareContact = async () => {
    try {
      let link = await AsyncStorage.getItem(
        Util.Constants.ASYNC_STORAGE_KEYS.APP_LINK
      );

      if (isEmpty(link)) {
        const response = await API.API_Calls.General.getAppURL();

        await AsyncStorage.setItem(
          Util.Constants.ASYNC_STORAGE_KEYS.APP_LINK,
          response.appLink
        );

        link = response.appLink;
      }

      Util.Functions.Share(`
        ${i18n?.t('InviteFriend.shareMessage', {
          link: link,
        })}
      `);
    } catch (e) {
      Util.Functions.Share(`
      ${i18n?.t('InviteFriend.shareMessage', {
        link: 'https://apps.apple.com/sa/app/urpay/id1585778338',
      })}
    `);
    }
  };

  const inviteAndClose = () => {
    return new Promise(async (resolve) => {
      await shareContact();
      ref?.current?.close();
      resolve();
      if (onInviteComplete) {
        onInviteComplete();
      }
    });
  };

  const cancelAndClose = () => {
    return new Promise((resolve) => {
      ref?.current?.close();
      resolve();
      if (onCancelComplete) {
        onCancelComplete();
      }
    });
  };

  return (
    <SliderModalV2
      
      ref={ref}
      header={undefined}
      maxHeight={height}
      onClose={onClose}>
      <View
        
        style={styles.modalContent}>
        <IconsV2
          
          name={'outlineInformation'}
          width={80}
          height={80}
        />
      </View>
      <View
        
        style={{padding: 20}}>
        <TextV2
          
          size={'24'}
          weight={'regular'}
          align={'center'}
          style={styles.titleText}>
          {t('EVoucher.NonRegistered.Title', 'Title')}
        </TextV2>
        <TextV2
          
          size={'16'}
          weight={'regular'}
          align={'center'}
          style={styles.descriptionText}>
          {t('EVoucher.NonRegistered.Description', 'Description.')}
        </TextV2>
        <ButtonV2
          
          type={'secondary'}
          size={'large'}
          label={t('Cancel.Button', 'Cancel')}
          action={() => {
            cancelAndClose().then();
          }}
          style={[{marginBottom: 24}]}
        />
        <ButtonV2
          
          size={'large'}
          type={'primary'}
          label={t('InviteFriends.Button', 'Invite Friends')}
          action={() => {
            inviteAndClose().then();
          }}
          style={styles.button}
        />
      </View>
    </SliderModalV2>
  );
});
