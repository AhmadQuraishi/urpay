import getTestId from 'urpay/utils/getTestId';
import Text from '../../../components/TextV2';
import {View} from 'react-native';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {TouchableOpacity} from 'react-native-gesture-handler';
import ButtonV2 from '../../../components/ButtonV2';
import {Util} from '../../../util';
import {useTheme} from 'src/Theme/useTheme';

export const DashboardItemTag = (props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  switch (props.contactItem.status) {
    case 'PENDING':
      return (
        <View
          {...getTestId('View.6716ccdd-6c1c-418e-b6e7-36048a5a2870')}
          onStartShouldSetResponder={(event) => true}
          onTouchEnd={(e) => {
            e.stopPropagation();
          }}>
          <TouchableOpacity
            {...getTestId(
              'TouchableOpacity.007427ca-8fe1-4270-9897-223dc982499b'
            )}
            onPress={() => props.onActivateBeneficiary(props.contactItem)}>
            <ButtonV2
              icon="WarningTriangleV1"
              {...getTestId('ButtonV2.923aa314-9223-4706-9045-a24d367e07be')}
              label={t('Verify.Button')}
              size={'small'}
              type={'secondary'}
              style={{minWidth: 64, paddingHorizontal: 10}}
            />
          </TouchableOpacity>
        </View>
      );
    case 'BLOCKED':
      return (
        <View
          {...getTestId('View.745de68e-27e4-420e-877a-15c6a4918933')}
          style={{
            borderRadius: 8,
            backgroundColor: `rgba(${Util.Functions.HexToRgb(
              AppStylesV2.background_negative
            )},0.1)`,
            paddingVertical: 10,
            paddingHorizontal: 12,
          }}>
          <Text
            {...getTestId('Text.6fcead83-d800-4ba6-8eeb-ec6c2fc14c43')}
            size={12}
            color={AppStylesV2.content_negative}>
            {t('Suspended.Status')}
          </Text>
        </View>
      );
    case 'UNDERREVIEW':
      return (
        <ButtonV2
          {...getTestId('ButtonV2.a15fa1a9-7c3c-480a-a765-452e6305755b')}
          style={{
            backgroundColor: AppStylesV2.content_paragraph + '1F',
            paddingHorizontal: 10,
            paddingVertical: 12,
          }}
          fontStyle={{color: AppStylesV2.content_paragraph}}
          label={t('UnderReview.Status')}
          size={'small'}
        />
      );
    case 'MOREINFONEEDED':
      return (
        <ButtonV2
          {...getTestId('ButtonV2.a1cd1fe3-e870-42d6-88e7-a38381ac7d26')}
          label={t('RequiredInfo.Button')}
          size={'small'}
          type={'secondary'}
          icon={'info'}
          style={{paddingHorizontal: 10, paddingVertical: 12}}
        />
      );
    default:
      return (
        <View
          {...getTestId('View.6716ccdd-6c1c-418e-b6e7-36048a5a2870')}
          onStartShouldSetResponder={(event) => true}
          onTouchEnd={(e) => {
            e.stopPropagation();
          }}>
          <TouchableOpacity
            {...getTestId(
              'TouchableOpacity.007427ca-8fe1-4270-9897-223dc982499b'
            )}
            onPress={() => props.contactSelectionHandler(props.contactItem)}>
            <ButtonV2
              {...getTestId('ButtonV2.923aa314-9223-4706-9045-a24d367e07be')}
              label={t('Transfer.Button')}
              size={'small'}
              type={'secondary'}
              style={{minWidth: 64, paddingHorizontal: 10}}
            />
          </TouchableOpacity>
        </View>
      );
  }
};
