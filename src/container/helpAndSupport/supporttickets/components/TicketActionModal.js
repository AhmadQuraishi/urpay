// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View, Dimensions} from 'react-native';
import {useTranslation} from 'react-i18next';
import Text from '../../../../components/TextV2';
import Button from '../../../../components/ButtonV2';
import {PageSpace} from '../../../../components/PageSpace/pageSpace';
import {SliderModalV2} from '../../../../components/SliderModalV2/sliderModalV2';
import IconsV2 from '../../../../components/IconsV2';
import {useTheme} from 'src/Theme/useTheme';

export const TicketActionModal = React.forwardRef((props, ref) => {
  const {AppStylesV2} = useTheme();
  const {ticketStatus, action} = props;
  const {t} = useTranslation();
  const closeAppRef = React.useRef();

  React.useImperativeHandle(ref, () => ({
    close: close,
    open: open,
  }));

  const close = () => {
    closeAppRef.current.close();
  };

  const open = () => {
    closeAppRef.current.open();
  };

  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.30ddb138-c3d4-498f-96f7-b0693bd10361')}
      ref={closeAppRef}
      onClose={() => {}}
      bgColor={AppStylesV2.background_light}
      withPaddingBottom={false}>
      <View
        {...getTestId('View.6bdfd1ae-3744-4605-b6b0-d103feb3b5ba')}
        style={{justifyContent: 'center', alignItems: 'center'}}>
        <View
          {...getTestId('View.d880b0ff-61c8-4797-b355-a522a01cebef')}
          style={{
            height: (Dimensions.get('window').height - 70) * 0.3,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          {ticketStatus === 'Resolved' ? (
            <IconsV2
              {...getTestId('IconsV2.de06c87e-e936-4d44-8271-942a2ca0f43a')}
              name="Repeat"
              width={60}
              height={60}
            />
          ) : (
            <IconsV2
              {...getTestId('IconsV2.febbb9d6-9e01-4315-a7bc-e54a9ade8d0c')}
              name="CloseCircle"
              width={60}
              height={60}
              fill={AppStylesV2.content_negative}
            />
          )}
          <Text
            {...getTestId('Text.630f5120-0225-4a06-9a39-cb69e0493572')}
            size="24"
            style={{marginTop: 24}}
            weight={'bold'}
            color={AppStylesV2.content_heading}>
            {ticketStatus === 'Resolved'
              ? t('Help.Reopen.Title')
              : t('Help.CancelTicket.Title')}
          </Text>
          <Text
            {...getTestId('Text.271660d0-76ea-4e01-bf2f-b68d01fec415')}
            size="16"
            style={{marginTop: 16}}
            weight={'regular'}
            color={AppStylesV2.content_paragraph}>
            {ticketStatus === 'Resolved'
              ? t('Help.Reopen.Description')
              : t('Help.CancelTicket.Descriptio')}
          </Text>
        </View>
        <View
          {...getTestId('View.4c4dacc6-ac62-4cfc-9cac-775456ceef26')}
          style={{width: '90%', marginVertical: 16}}>
          <Button
            label={t('NoThanks.Button')}
            action={() => {
              closeAppRef.current.close();
            }}
            type={'secondary'}
            size={'medium'}
          />
          <PageSpace
            {...getTestId('PageSpace.0d3a14f8-3bfc-4168-8102-5c8489f9f5c4')}
          />
          <Button
            textColor={AppStylesV2.new_color_63}
            label={
              ticketStatus === 'Resolved'
                ? t('ReopenTicket.Button')
                : t('CancelTicket.Button')
            }
            action={() => {
              action();
            }}
            type={'primary'}
            size={'medium'}
          />
        </View>
      </View>
    </SliderModalV2>
  );
});
