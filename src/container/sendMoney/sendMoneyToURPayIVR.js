// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import Text from '../../components/Text';
import Icon from '../../components/Icons';
import {useTranslation} from 'react-i18next';
import Button from '../../components/ButtonV2';
import {SuccessNewContainer} from '../../components/SuccessNewContainer';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  ref: string,
  data: {
    image: string, //receiver image
    name: string, //receiver name
    amount: string, //amount sent
  },
  close: () => {},
};

export const SendMoneyToURPayIVR = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();

  return (
    <View
      {...getTestId('View.0ad70ae6-2eca-444e-9cd0-9445134fa61c')}
      style={{
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '100%',
        width: '100%',
      }}>
      <SuccessNewContainer
        {...getTestId(
          'SuccessNewContainer.0773468e-ef80-40d6-8b02-654a70a4e73f'
        )}
        message={t('IVR.confirmMsg')}
        title={t('IVR.confirmTitle')}
        iconName={'IVR'}
        style={{marginHorizontal: 35, height: '75%'}}
        iconSize={{width: 150, height: 150}}
      />
      <View
        {...getTestId('View.dd1f1476-b0c9-4621-89b0-048f3876184f')}
        style={{
          margin: 20,
          width: '90%',
          justifyContent: 'flex-start',
          alignItems: 'center',
          height: '25%',
        }}>
        <View
          {...getTestId('View.267b43cb-4a91-4d2a-a8a2-b430e50f8898')}
          style={{
            flexDirection: 'row',
            marginHorizontal: 20,
            padding: 15,
            justifyContent: 'space-between',
            alignItems: 'center',
            borderWidth: 0.5,
            borderColor: AppStylesV2.content_paragraph,
            borderRadius: 10,
            marginBottom: 30,
          }}>
          <View {...getTestId('View.3a3f13be-60a6-4983-b8ba-0183c657261a')}>
            <Icon
              {...getTestId('Icon.bd2bd988-2887-47a7-a2e1-4a242b5df68e')}
              name={'AlertMessage'}
              width={22}
              height={22}
            />
          </View>
          <PageSpace
            {...getTestId('PageSpace.9471276c-b5c5-4a81-9d76-06cc6917a04d')}
            isHorizontal={true}
          />
          <View {...getTestId('View.e68d08a1-41ac-4901-aaa1-ead411ed251c')}>
            <Text
              {...getTestId('Text.4c2d3683-a8e2-4f38-b90a-44f6b2a4f429')}
              size={4}
              color={AppStylesV2.content_paragraph}>
              {t('IVR.alert')}
            </Text>
          </View>
        </View>
        <View
          {...getTestId('View.97e7feb2-65b7-4825-a5b5-055ef33e382a')}
          style={{width: '100%'}}>
          <Button
            label={t('general.done')}
            action={props.close}
            type={'primary'}
          />
        </View>
      </View>
    </View>
  );
};
