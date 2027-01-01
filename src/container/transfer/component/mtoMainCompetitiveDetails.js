
import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import IconsV2 from 'src/components/IconsV2';
import {useTheme} from 'src/Theme/useTheme';
import {TextV2} from 'urpay/components';
import {Util} from 'urpay/utils/index';

export const MTOMainCompetitiveDetails = ({mainMetadata, t, selected}) => {
  const {AppStylesV2} = useTheme();
  const {i18n} = useTranslation();
  return (
    <>
      <View

{...getTestId('View.ce3c7e20-790a-4885-a91d-fae4a4dc12b5')}
        style={{
          borderTopWidth: 1,
          borderColor: selected
            ? AppStylesV2.border_default
            : AppStylesV2.border_default,
          width: '100%',
          marginVertical: 10,
        }}
      />

      <View
{...getTestId('View.08b242e3-0bc5-43cf-96ba-a246824382f3')}
 style={{flexDirection: 'row', flexWrap: 'wrap'}}>
        {mainMetadata.map((metadata) => {
          return (
            <View

{...getTestId('View.79db69aa-903d-4019-81ef-9d69cdef294c')}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginEnd: 18,
              }}>
              <IconsV2

{...getTestId('IconsV2.e08539f6-0899-4544-ab1d-753824cd405b')}
                style={{marginEnd: 3}}
                width={16}
                height={16}
                name={Util.Functions.getCompetitiveDetailIcon(
                  metadata.key,
                  true,
                  selected
                )}
              />

              <TextV2

{...getTestId('TextV2.feb0f8bb-fa0a-4a71-a17a-d4be650dbf06')}
                size="12"
                color={
                  selected
                    ? AppStylesV2.content_inverted
                    : AppStylesV2.content_paragraph
                }>
                {Util.Functions.mtoDetailTextMapping(
                  t,
                  metadata.key,
                  metadata.valueEn,
                  false,
                  i18n.language === 'ar' ? metadata.valueAr : metadata.valueEn
                )}
              </TextV2>
            </View>
          );
        })}
      </View>
    </>
  );
};
