// @flow

import * as React from 'react';
import {useCallback, useMemo} from 'react';
import style from './styles';
import type {GiftDetailsSectionProps, KeyValuePair} from './types';
import {View} from 'react-native';
import Text from 'src/components/TextV2/TextV2';
import {useTranslation} from 'react-i18next';
import Card from 'src/components/CardV2';
import languageUtil from 'urpay/utils/languageUtil';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const GiftDetailsSection = ({
  giftDetails,
}: GiftDetailsSectionProps): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const keyValueParis = useMemo(() => {
    return [
      {
        label: t('EVoucher.Checkout.Label1'),
        value: languageUtil.translate({
          ar: giftDetails?.receiverNameAr,
          en: giftDetails?.receiverNameEn,
        }),
        type: 'text',
      },
      {
        label: 'line',
        value: '',
      },
      {
        label: t('EVoucher.Checkout.Label2'),
        value: t(giftDetails?.phraseKey),
        type: 'text',
      },
      {
        label: 'line',
        value: '',
      },
      {
        label: t('EVoucher.Checkout.Label3'),
        value: giftDetails?.giftMessage,
        type: 'text',
        amountSize: 14,
      },
    ];
  }, [
    giftDetails?.giftMessage,
    giftDetails?.phraseKey,
    giftDetails?.receiverNameAr,
    giftDetails?.receiverNameEn,
  ]);

  const renderContent = useCallback(() => {
    return keyValueParis.map((val: KeyValuePair, index: number) => {
      return (
        <View
          
          key={index}
          style={styles.summaryItemRow}>
          <View
            
            style={styles.summaryItemLabelValueColumn}>
            {val.label !== 'line' && (
              <Text
                
                size={'10'}>
                {val.label}
              </Text>
            )}
            <View
              
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <Text
                
                style={styles.textValueColumn}
                size={'14'}>
                {val.value}
              </Text>
            </View>
          </View>

          {val.label === 'line' && (
            <View
              
              style={styles.line}
            />
          )}
        </View>
      );
    });
  }, [keyValueParis]);

  if (!giftDetails) {
    return null;
  }

  return (
    <View
      
      style={{marginBottom: 25}}>
      <Text
        
        size={20}
        weight={510}
        color={AppStylesV2.content_heading}
        style={styles.title}>
        {t('EVoucher.Checkout.Section1')}
      </Text>
      <Card>{renderContent()}</Card>
    </View>
  );
};

export default GiftDetailsSection;
