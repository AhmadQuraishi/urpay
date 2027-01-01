// @flow
import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {AppStylesV2} from 'src/AppV2.style';
import {useTranslation} from 'react-i18next';
import TextV2 from 'src/components/TextV2';
import Icon from 'src/components/IconsV2';

const ProgressBar = ({orderStatus, counterValue, prepTime}) => {
  const {t, i18n} = useTranslation();
  const segmentWidth = (value) => {
    if (value === prepTime) {
      return 0;
    }
    if (value === 0) {
      return '100%';
    }
    return `${100 - (value / prepTime) * 100}%`;
  };

  return (
    <View
      {...getTestId('View.c84223fb-eb8a-4b95-a057-ad1cd93c9223')}
      style={styles.container}>
      <View
        {...getTestId('View.eac87694-01a4-4fbd-99c2-823e5f92951e')}
        style={styles.segmentWrapper}>
        <View
          {...getTestId('View.1c4e80d2-6dfe-4dfe-a079-c6c76ddbca12')}
          style={[
            styles.segment,
            {backgroundColor: AppStylesV2.new_background_color_1},
          ]}>
          <View
            {...getTestId('View.fa92559b-ba8b-4786-82de-41fad0efeebd')}
            style={[
              styles.segmentDynamic,
              {
                width: orderStatus === 'pending' ? '75%' : '100%',
                backgroundColor:
                  orderStatus === 'pending' ||
                  orderStatus === 'accepted' ||
                  orderStatus === 'paid'
                    ? AppStylesV2.new_background_color_2
                    : AppStylesV2.new_background_color_1,
              },
            ]}
          />
        </View>
        <View
          {...getTestId('View.19c92423-4b93-4ce5-969e-b991449d717d')}
          style={[
            styles.label,
            {
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              height: 16,
            },
          ]}>
          <Icon
            {...getTestId('Icon.f66712f8-543b-4f1e-b9ef-a6fd0671ce22')}
            name={'TickCircleFilled'}
            width={16}
            height={16}
            fill={AppStylesV2.new_background_color_2}
            style={{marginRight: 4}}
          />
          <TextV2
            {...getTestId('TextV2.24a883a8-3ed1-441e-91e9-bb351b704c3f')}
            color={AppStylesV2.new_background_color_1}
            size={'12'}>
            {t('foodPickup.ordersV2.pending', 'Waiting')}
          </TextV2>
        </View>
      </View>
      <View
        {...getTestId('View.71f62ac8-ae22-480b-8170-5d1d6542a9cd')}
        style={styles.segmentWrapper}>
        <View
          {...getTestId('View.0034c11e-1d87-41a8-808c-dd8d3fe9eb6d')}
          style={[
            styles.segment,
            {backgroundColor: AppStylesV2.new_background_color_1},
          ]}>
          <View
            {...getTestId('View.c7e491e9-d909-496d-9b19-c707249816c0')}
            style={[
              styles.segmentDynamic,
              {
                width:
                  orderStatus === 'accepted'
                    ? '75%'
                    : orderStatus === 'paid'
                      ? '100%'
                      : '0%',
                backgroundColor:
                  orderStatus === 'accepted' || orderStatus === 'paid'
                    ? AppStylesV2.new_background_color_4
                    : AppStylesV2.new_background_color_1,
              },
            ]}
          />
        </View>
        <View
          {...getTestId('View.0329a627-ccba-4beb-886b-4fff147f9b15')}
          style={[
            styles.label,
            {
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              height: 16,
            },
          ]}>
          {orderStatus === 'accepted' || orderStatus === 'paid' ? (
            <Icon
              {...getTestId('Icon.afb465cf-40ec-490b-89d5-cf5a9f061bcf')}
              name={'TickCircleFilled'}
              width={16}
              height={16}
              fill={AppStylesV2.new_background_color_4}
              style={{marginRight: 4}}
            />
          ) : null}
          <TextV2
            {...getTestId('TextV2.10397bf2-cee1-4eb9-98f6-945f4847d2af')}
            color={
              orderStatus === 'accepted' || orderStatus === 'paid'
                ? AppStylesV2.new_background_color_4
                : AppStylesV2.new_background_color_3
            }
            size={'12'}>
            {t('foodPickup.ordersV2.accepted', 'Accepted')}
          </TextV2>
        </View>
      </View>
      <View
        {...getTestId('View.6e54d2d7-94fb-4205-856c-ae60e70e9b4a')}
        style={styles.segmentWrapper}>
        <View
          {...getTestId('View.7f55f5bd-66f4-4cb4-b7f4-cd99382c7715')}
          style={[
            styles.segment,
            {backgroundColor: AppStylesV2.new_background_color_1},
          ]}>
          <View
            {...getTestId('View.66ea7610-3b5c-43e6-b6f3-a41ad8d2d9dd')}
            style={[
              styles.segmentDynamic,
              {
                width:
                  orderStatus === 'paid' ? segmentWidth(counterValue) : '0%',
                backgroundColor:
                  orderStatus === 'paid'
                    ? AppStylesV2.new_background_color_5
                    : AppStylesV2.new_background_color_1,
              },
            ]}
          />
        </View>
        <View
          {...getTestId('View.c94bbd93-ea7f-42aa-98ca-eb218cd8471f')}
          style={[
            styles.label,
            {
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              height: 16,
            },
          ]}>
          {orderStatus === 'paid' ? (
            <Icon
              {...getTestId('Icon.0b1dff21-5d24-44b3-a9dd-d4cc3b0291ae')}
              name={'TickCircleFilled'}
              width={16}
              height={16}
              fill={AppStylesV2.new_background_color_5}
              style={{marginRight: 4}}
            />
          ) : null}
          <TextV2
            {...getTestId('TextV2.724b8131-fc4d-4a4c-8150-e9ae7b43ff67')}
            color={
              orderStatus === 'paid'
                ? AppStylesV2.new_background_color_5
                : AppStylesV2.new_background_color_3
            }
            size={'12'}>
            {t('foodPickup.ordersV2.pregaring', 'Preparing')}
          </TextV2>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  segmentWrapper: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  segment: {
    width: 109,
    height: 8,
    flexDirection: 'row',
    marginRight: 5,
    borderRadius: 5,
  },
  segmentDynamic: {
    position: 'absolute',
    height: '100%',
    borderRadius: 5,
  },
  label: {
    marginTop: 5,
  },
});

export default ProgressBar;
