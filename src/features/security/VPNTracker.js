// @flow

import {t} from 'i18next';
import {useEffect, useRef} from 'react';
import {Modal, StyleSheet, View, Animated} from 'react-native';

import VpnDetect from '../../assets/img/VpnDetect.svg';
import {TextV2} from 'urpay/components';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export const VPNTracker = ({isModalOpen}) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideInRight = useRef(new Animated.Value(100)).current; // Initial position for right slide
  const slideInLeft = useRef(new Animated.Value(-100)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideInRight, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideInLeft, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Modal
      {...getTestId('Modal.99c9830c-b231-4e0c-b4eb-d1ed987cacd0')}
      visible={isModalOpen}
      transparent={true} // Ensure modal is transparent
      animationType="none">
      <View
        {...getTestId('View.983e056c-79ff-4fc1-920c-ac4b7c29ea47')}
        style={styles.container}>
        <Animated.View style={[styles.ImageContainer, {opacity: fadeAnim}]}>
          <VpnDetect />
        </Animated.View>

        <View style={styles.textContainer}>
          <Animated.View
            style={[
              {
                opacity: fadeAnim,
                transform: [{translateX: slideInRight}], // Slide in from the right
              },
            ]}>
            <TextV2
              {...getTestId('TextV2.6b938784-8ba5-4536-a881-85074e53e6ea')}
              weight="bold"
              align="center"
              color={AppStylesV2.content_inverted}
              size="24"
              style={styles.header}>
              {t('LoginReg.DisVPN.Title')}
            </TextV2>
          </Animated.View>
          <Animated.View
            style={[
              {
                opacity: fadeAnim,
                transform: [{translateX: slideInLeft}], // Slide in from the left
              },
            ]}>
            <TextV2
              {...getTestId('TextV2.c30032a2-d6fb-4c80-9664-9c2c01eb797a')}
              weight="regular"
              align="center"
              color={AppStylesV2.content_inverted}
              size="16"
              style={styles.subtitle}>
              {t('LoginReg.DisVPN.Des')}
            </TextV2>
          </Animated.View>
        </View>
      </View>
    </Modal>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: AppStylesV2.background_action,
      flex: 1,
      paddingHorizontal: AppStylesV2.page_padding + 16,
    },
    ImageContainer: {
      alignItems: 'center',
      minHeight: 200,
    },
    textContainer: {
      paddingTop: 20,
      gap: 16,
    },
    header: {
      lineHeight: 38,
      color: AppStylesV2.content_inverted,
    },
    subtitle: {
      lineHeight: 30,
      color: AppStylesV2.content_inverted,
    },
  });
