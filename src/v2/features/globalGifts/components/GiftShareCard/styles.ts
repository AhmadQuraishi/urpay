import { StyleSheet } from 'react-native';
import { AppStylesV2Type } from 'src/AppV2.style';
import { getScaleSize as s, getScreenWidth } from 'urpay/utils/dimensionsUtil';

// All dimensions come straight from the Figma "Gift Share" frame (375 x 670)
// and are scaled from that 375px baseline so the card stays proportional.
export const CARD_WIDTH = 375;
export const CARD_HEIGHT = 670;

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    offscreen: {
      position: 'absolute',
      top: 0,
      left: getScreenWidth(),
    },
    card: {
      width: s(CARD_WIDTH),
      height: s(CARD_HEIGHT),
      borderRadius: s(20),
      overflow: 'hidden',
    },
    gradient: {
      borderRadius: s(20),
    },
    glowTopRight: {
      position: 'absolute',
      left: s(239),
      top: s(-79.7),
    },
    glowLeft: {
      position: 'absolute',
      left: s(-151),
      top: s(39.85),
    },
    glowLowerRight: {
      position: 'absolute',
      left: s(155),
      top: s(446.33),
    },
    ribbonRight: {
      position: 'absolute',
      left: s(293),
      top: s(107.2),
    },
    ribbonLowerLeft: {
      position: 'absolute',
      left: s(-66 ),
      top: s(466.26),
    },
    logo: {
      position: 'absolute',
      left: s(25.11),
      top: s(22.72),
    },
    sheet: {
      position: 'absolute',
      left: s(16),
      top: s(180),
      width: s(343),
      minHeight: s(352),
      backgroundColor: appStylesV2.background_light,
      borderRadius: s(16),
      paddingTop: s(48),
      paddingBottom: s(24),
      alignItems: 'center',
      overflow: 'hidden',
    },
    sheetContent: {
      width: s(311),
      minHeight: s(280),
      justifyContent: 'flex-end',
      alignItems: 'center',
      gap: s(24),
    },
    titleGroup: {
      width: s(311),
      alignItems: 'center',
      gap: s(16),
    },
    titleAndMessage: {
      width: '100%',
      alignItems: 'center',
      gap: s(5),
    },
    title: {
      width: '100%',
    },
    giftMessage: {
      width: '100%',
      alignItems: 'center',
      paddingHorizontal: s(15),
      paddingVertical: s(9),
      borderRadius: s(14),
      backgroundColor: appStylesV2.background_default,
    },
    giftMessageText: {
      width: '100%',
    },
    giftContent: {
      width: '100%',
      alignItems: 'center',
      gap: s(10),
    },
    productVisual: {
      width: '100%',
      height: s(156),
      borderRadius: s(14),
      backgroundColor: appStylesV2.background_default,
      overflow: 'hidden',
    },
    decorativeShapes: {
      position: 'absolute',
      left: s(13.55),
      top: s(9.56),
    },
    productImageWrapper: {
      position: 'absolute',
      left: s((311 - 143) / 2),
      top: s((156 - 149) / 2),
      // left: s((311 - 143.464) / 2 + 0.5),
      // top: s((156.615 - 149.442) / 2 - 0.11),
      alignItems: 'center',
      justifyContent: 'center',
    },
    // Anchored to the product image's top-right corner (offsets from Figma).
    confettiStroke1: {
      position: 'absolute',
      top: s(9),
      right: s(15),
    },
    confettiStroke2: {
      position: 'absolute',
      top: s(28),
      right: s(3),
    },
    productName: {
      width: '100%',
    },
    beneficiary: {
      width: s(311),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: s(8),
    },
    avatar: {
      width: s(40),
      height: s(40),
    },
    avatarCircle: {
      width: s(40),
      height: s(40),
      borderRadius: s(20),
      backgroundColor: appStylesV2.primary,
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    },
    avatarBadge: {
      position: 'absolute',
      right: 0,
      bottom: 0,
      width: s(16),
      height: s(16),
      borderRadius: s(8),
      backgroundColor: appStylesV2.primary,
      borderWidth: s(1),
      borderColor: appStylesV2.background_default,
      alignItems: 'center',
      justifyContent: 'center',
    },
    beneficiaryText: {
      gap: s(4),
      alignItems: 'flex-start',
    },
    hero: {
      position: 'absolute',
      left: s(88),
      top: s(60),
      width: s(199),
      height: s(159),
    },
    heart: {
      position: 'absolute',
      left: s(125),
      top: s(23),
    },
    giftIllustration: {
      position: 'absolute',
      left: s(33),
      top: s(0),
      width: s(122),
      height: s(151),
    },
    sparkle1: {
      position: 'absolute',
      left: s(0),
      top: s(84),
    },
    sparkle2: {
      position: 'absolute',
      left: s(34),
      top: s(9),
    },
    sparkle3: {
      position: 'absolute',
      left: s(178),
      top: s(25),
    },
    confetti1: {
      position: 'absolute',
      left: s(0),
      top: s(33),
    },
    // Figma rotates this instance 80deg; offset centers the un-rotated box
    // inside the rotated bounding box (29.8 x 28.83).
    confetti2: {
      position: 'absolute',
      left: s(80),
      top: s(55),
      transform: [{ rotate: '80deg' }],
    },
  });

export default styles;
