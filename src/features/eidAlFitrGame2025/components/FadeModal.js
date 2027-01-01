//@flow

import React, {useState, useEffect, useMemo} from 'react';
import {
  Modal,
  View,
  StyleSheet,
  TouchableWithoutFeedback,
  Dimensions,
  Pressable,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import {useTheme} from 'src/Theme/useTheme';
import type {Node} from 'react';
import IconsV2 from 'src/components/IconsV2';
import Text from 'src/components/TextV2/TextV2';
import {useStyle} from 'src/Theme/useStyle';
import {getScreenHight, getScreenWidth} from 'urpay/utils/dimensionsUtil';
import {AppHeader} from 'src/components/AppHeaderV2';

const {width, height} = Dimensions.get('window');

type FadeModalProps = {
  visible: boolean,
  onClose: () => void,
  children: Node,
  title?: string,
  showCloseButton?: boolean,
};

export const FadeModal = ({
  visible,
  onClose,
  children,
  title,
  showCloseButton = true,
}: FadeModalProps): Node => {
  const [modalVisible, setModalVisible] = useState(visible);
  const fadeAnim = useSharedValue(0);
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();
  // Handle visibility changes from parent
  useEffect(() => {
    if (visible) {
      setModalVisible(true);
      fadeAnim.value = withTiming(1, {
        duration: 300,
        easing: Easing.out(Easing.ease),
      });
    } else {
      fadeAnim.value = withTiming(
        0,
        {
          duration: 300,
          easing: Easing.in(Easing.ease),
        },
        () => {
          runOnJS(setModalVisible)(false);
        }
      );
    }
  }, [visible, fadeAnim]);

  // Handle backdrop press
  const handleBackdropPress = () => {
    onClose();
  };

  // Prevent touches on the modal content from closing the modal
  const handleModalPress = (e) => {
    e.stopPropagation();
  };

  // Animated styles
  const backdropStyle = useAnimatedStyle(() => {
    return {
      opacity: fadeAnim.value,
    };
  });

  const modalStyle = useAnimatedStyle(() => {
    return {
      opacity: fadeAnim.value,
      transform: [
        {
          scale: fadeAnim.value * 0.05 + 0.95, // Subtle scale effect
        },
      ],
    };
  });

  const rightIcon = useMemo(() => [{icon: 'Cancel', action: onClose}], []);

  return (
    <Modal
      transparent
      visible={modalVisible}
      onRequestClose={onClose}
      animationType="none">
      <TouchableWithoutFeedback onPress={handleBackdropPress}>
        <View style={styles.container}>
          <Animated.View style={[styles.backdrop, backdropStyle]} />

          <Animated.View
            style={[
              styles.modalContainer,
              modalStyle,
              {backgroundColor: AppStylesV2.background_light},
            ]}>
            <TouchableWithoutFeedback onPress={handleModalPress}>
              <View style={styles.modalContent}>
                <AppHeader headerText={title} rightIcon={rightIcon} />
                <View style={styles.childrenContainer}>{children}</View>
              </View>
            </TouchableWithoutFeedback>
          </Animated.View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    backdrop: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: `${AppStylesV2.dark}90`,
    },
    modalContainer: {
      width: getScreenWidth(85),
      maxHeight: getScreenHight(80),
      borderRadius: 24,
      overflow: 'hidden',
    },
    modalContent: {
      paddingVertical: AppStylesV2.page_padding,
      paddingHorizontal: AppStylesV2.page_padding * 0.5,
    },
    childrenContainer: {
      maxHeight: getScreenHight(70),
    },
  });
