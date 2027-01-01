//@flow
import {StyleSheet, View} from 'react-native';
import React from 'react';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import Text from 'src/components/TextV2';
import Button from 'src/components/ButtonV2';
import {useTheme} from 'src/Theme/useTheme';
import {useTranslation} from 'react-i18next';
import {useStyle} from 'src/Theme/useStyle';
import type {Node} from 'react';

type Props = {
  onAccept: () => void,
  onReject: () => void,
  closeModalRef: any,
};

export const CloseModal = (props: Props): Node => {
  const {onAccept, onReject, closeModalRef} = props;
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();

  return (
    <SliderModalV2
      onClose={onReject}
      maxHeight={400}
      ref={closeModalRef}
      Icon={'Alert'}>
      <View style={styles.container}>
        <View style={styles.textContainer}>
          <Text
            size={24}
            weight={'bold'}
            color={AppStylesV2.content_heading}
            align={'center'}
            style={styles.title}>
            {t('Eidiya.Exit.Title')}
          </Text>
          <Text
            size={16}
            weight={'light'}
            color={AppStylesV2.content_paragraph}
            align={'center'}
            style={styles.description}>
            {t('Eidiya.Exit.Description')}
          </Text>
        </View>
        <View style={styles.buttonsContainer}>
          <Button
            label={t('Cancel.Button')}
            action={() => {
              onReject();
              closeModalRef.current.close();
            }}
            type={'secondary'}
            containerStyle={styles.buttonContainerStyle}
            style={styles.buttonStyle}
          />
          <Button
            label={t('Exit.Button')}
            action={() => {
              onAccept();
              closeModalRef.current.close();
            }}
            type={'primary'}
            containerStyle={styles.buttonContainerStyle}
            style={styles.buttonStyle}
          />
        </View>
      </View>
    </SliderModalV2>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'column',
      justifyContent: 'space-around',
      alignItems: 'center',
      paddingHorizontal: 16,
    },
    textContainer: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    title: {marginTop: 30},
    description: {
      paddingVertical: 16,
    },
    buttonsContainer: {
      width: '100%',
    },
    buttonContainerStyle: {
      width: '100%',
      marginTop: 8,
    },
    buttonStyle: {
      //   margin: 24,
    },
  });
