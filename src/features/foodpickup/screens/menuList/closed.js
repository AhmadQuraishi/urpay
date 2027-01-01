// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {Linking, Platform, TouchableOpacity, View} from 'react-native';
import {useTranslation} from 'react-i18next';

import Icon from 'src/components/Icons';
import Card from 'src/components/Card';
import Text from 'src/components/Text';
import style from './style';
import ModalHeader from 'src/components/modalHeader';
import PageContainer from 'src/components/PageContainer';
import {useNavigation} from '@react-navigation/native';
import {ModalRoutes} from 'src/routes/RoutesList';
import {useRoute} from '@react-navigation/core';
import {AppStylesV2} from 'src/AppV2.style';

export const CloseBranch = (props) => {
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  const shopData = useRoute().params?.shopData;
  const updateBranch = useRoute().params?.updateBranch;

  const closeModel = () => {
    navigation.goBack();
  };
  const changeBranch = () => {
    navigation.goBack();
    navigation.navigate(ModalRoutes.NGO.BRANCH_LIST_MAP, {
      shopData,
      updateBranch,
    });
  };
  return (
    <>
      <View
        {...getTestId('View.ed10b545-a6fe-4990-b59c-0e3129c09a5d')}
        style={{backgroundColor: AppStylesV2.background_light, flex: 1}}>
        <ModalHeader
          {...getTestId('ModalHeader.4888d1b5-db1b-4ca4-97d0-1d6f7a5623e1')}
          onClose={closeModel}
        />
        <PageContainer
          {...getTestId('PageContainer.99536f40-5e68-4da5-a6b8-7fac44ac5eaa')}
          bgColor={AppStylesV2.background_light}
          withPadding={false}
          withScroll={false}
          withBottomPadding={true}>
          <View
            {...getTestId('View.9285b570-8161-4d71-a6dd-2a85acb1d5db')}
            style={{
              flex: 1,
              justifyContent: 'space-between',
            }}>
            <View {...getTestId('View.bc9cca2f-4b55-4d85-a2d5-35573d0c2c9d')} />
            <View
              {...getTestId('View.418c7ccc-fb02-4b93-b5ce-2512f1e2adf2')}
              style={{alignItems: 'center'}}>
              <Icon
                {...getTestId('Icon.dcaaa780-d52d-4b57-97d7-26bb424e58d9')}
                name={'Closed'}
                width={87}
                height={78}
                fill={AppStylesV2.content_paragraph}
              />
              <Text
                {...getTestId('Text.3b1519e6-8bbb-4ba7-a55f-4dfa9116d398')}
                // color={AppStylesV2.content_paragraph}
                size={14}
                weight={'bold'}
                align={'center'}>
                {t('foodPickup.closedBranch')}{' '}
              </Text>
              <Text
                {...getTestId('Text.4fe32c6c-d232-4c63-bf47-350a7e96fc00')}
                color={AppStylesV2.content_paragraph}
                size={6}
                style={{marginTop: 10}}>
                {t('foodPickup.checkBranch')}{' '}
              </Text>
              <Text
                {...getTestId('Text.ec5ccdeb-f6a7-44c8-bfd4-6e91547fd2c3')}
                size={6}
                style={{marginTop: 20}}>
                {t('foodPickup.checkBranch2')}{' '}
              </Text>
            </View>
            <View {...getTestId('View.b36c16f8-c72f-4198-8cdb-48fcacf82ff4')}>
              <TouchableOpacity
                {...getTestId(
                  'TouchableOpacity.a591ddb6-436d-49ea-a13d-33bcc46f90af'
                )}
                onPress={changeBranch}
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <View
                  {...getTestId('View.d16acd1b-1b38-4d1d-aca0-db8ef1d1b02d')}
                  style={style.change}>
                  <Text
                    {...getTestId('Text.f27d7ae2-a053-4a71-8e22-d7bceb7e969a')}
                    size={4}
                    color={AppStylesV2.content_inverted}>
                    {t('foodPickup.change')}
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                {...getTestId(
                  'TouchableOpacity.d348e399-c0a5-455c-b086-6d9dcea88353'
                )}
                onPress={closeModel}
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: 15,
                }}>
                <View
                  {...getTestId('View.e5a249f5-5c6a-403c-a3a4-b79d3b98f0a2')}
                  style={style.cancel}>
                  <Text
                    {...getTestId('Text.ddc345ff-03b8-4bc3-a26a-eb70dc98f8aa')}
                    size={4}
                    color={AppStylesV2.secondary_yellow}>
                    {t('foodPickup.cancel')}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </PageContainer>
      </View>
    </>
  );
};
