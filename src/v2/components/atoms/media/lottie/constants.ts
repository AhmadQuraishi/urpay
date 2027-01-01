import AnimatedLottieViewProps from 'lottie-react-native';

export type LottieAnimationName =
  | 'Animation_Splashscreen'
  | 'SuccessAnimation'
  | 'Animation_Rocket'
  | 'Animation_Fingerprint'
  | 'Animation_Notifications'
  | 'Animation_Payment_Success'
  | 'Animation_ComingSoon'
  | 'Animation_TransactionSuccess'
  | 'Animation_Scanning'
  | 'Animation_FaceId'
  | 'VerificationAnimation'
  | 'Confetti'
  | 'SheepParty'
  | 'Preparation'
  | 'WaitingForAcceptance'
  | 'ReadyForPickUP'
  | 'Accepted'
  | 'madaCard'
  | 'IVRCall'
  | 'MoneySent'
  | 'SuccessBill'
  | 'UrpayLogo'
  | 'GiftBox'
  | 'ActivityIndicator'
  | 'MokafaGift'
  | 'AddToCart'
  | 'CartGiftBox'
  | 'AddToCartLoader'
  | 'EidConfetti'
  | 'PullToRefreshLight'
  | 'PullToRefreshDark'
  | 'DarkBackground'
  | 'LightBackground'
  | 'KidBackground'
  | 'PremiumBackground'
  | 'BraceletNFC'
  | 'UrpayLoading'
  | 'RevampGiftIntro'
  | 'RevampGiftDetail'
  | 'last_success'
  | 'MORENAV'
  | 'MarketPlace'
  | 'Beneficiaries'
  | 'DashboardHome'
  | 'Payments'
  | 'Landing_oneStop'
  | 'Landing_rocket'
  | 'Landing_walletAndCoins'
  | 'SkeletonPlaceholder'
  ;

type LottieAnimationConfig = {
  source: any;
  autoPlay?: boolean;
  loop?: boolean;
  speed?: number;
  resizeMode?: AnimatedLottieViewProps['resizeMode'];
  style?: AnimatedLottieViewProps['style'];
};

export const lottieAnimations: Record<
  LottieAnimationName,
  LottieAnimationConfig
> = {
  Animation_Splashscreen: {
    source: require('src/assets/lottie/Openload.json'),
    autoPlay: true,
    loop: false,
  },
  SuccessAnimation: {
    source: require('src/assets/lottie/SuccessNew.json'),
    autoPlay: true,
    loop: false,
    style: { height: 180, width: 180 },
  },
  Animation_Rocket: {
    source: require('src/assets/lottie/18889-rocket-qualibrate.json'),
    speed: 0.5,
    autoPlay: true,
    loop: true,
  },
  Animation_Fingerprint: {
    source: require('src/assets/lottie/2596-fingerprint-success.json'),
    speed: 0.5,
    autoPlay: true,
    loop: true,
  },
  Animation_Notifications: {
    source: require('src/assets/lottie/animation_notifiction_2.json'),
    autoPlay: true,
    loop: true,
  },
  Animation_Payment_Success: {
    source: require('src/assets/lottie/18923-payment-success.json'),
    autoPlay: true,
    loop: false,
  },
  Animation_ComingSoon: {
    source: require('src/assets/lottie/ComingSoon.json'),
    autoPlay: true,
    loop: true,
  },
  Animation_TransactionSuccess: {
    source: require('src/assets/lottie/16395-success.json'),
    autoPlay: true,
    loop: false,
  },
  Animation_Scanning: {
    source: require('src/assets/lottie/lf30_editor_scanning.json'),
    autoPlay: true,
    loop: true,
  },
  Animation_FaceId: {
    source: require('src/assets/lottie/31873-face-id-scan.json'),
    autoPlay: true,
    loop: true,
  },
  VerificationAnimation: {
    source: require('src/assets/lottie/verificationType.json'),
    autoPlay: true,
    loop: true,
  },
  Confetti: {
    source: require('src/assets/lottie/confetti_success.json'),
    autoPlay: true,
    loop: true,
    speed: 0.6,
  },
  SheepParty: {
    source: require('src/assets/lottie/partyConfetti.json'),
    autoPlay: true,
    loop: false,
    speed: 0.4,
  },
  Preparation: {
    source: require('src/assets/lottie/preparation.json'),
    autoPlay: true,
    loop: true,
    style: { height: 100, width: 100 },
  },
  WaitingForAcceptance: {
    source: require('src/assets/lottie/waiting_for_acceptance.json'),

    autoPlay: true,
    loop: true,
    style: { height: 150, width: 150 },
  },
  ReadyForPickUP: {
    source: require('src/assets/lottie/ready-for-pickup.json'),
    autoPlay: true,
    loop: true,
    style: { height: 150, width: 150 },
  },
  Accepted: {
    source: require('src/assets/lottie/Blue-c.json'),
    autoPlay: true,
    loop: true,
    style: { height: 140, width: 140 },
  },
  madaCard: {
    source: require('src/assets/lottie/tutorial.json'),
    autoPlay: false,
    loop: true,
  },
  IVRCall: {
    source: require('src/assets/lottie/IVRCALL.json'),
    autoPlay: true,
    loop: true,
  },
  MoneySent: {
    source: require('src/assets/lottie/Moneysent.json'),
    autoPlay: true,
    loop: false,
  },
  SuccessBill: {
    source: require('src/assets/lottie/bill.json'),
    autoPlay: true,
    loop: false,
  },
  UrpayLogo: {
    source: require('src/assets/lottie/urpaySplashNew.json'),
    autoPlay: true,
    loop: false,
  },
  GiftBox: {
    source: require('src/assets/lottie/GiftBox.json'),
    loop: false,
    speed: 1.4,
  },
  ActivityIndicator: {
    source: require('src/assets/lottie/Urpay_Loader_lottie.json'),
    autoPlay: true,
    loop: false,
    speed: 1,
  },
  MokafaGift: {
    source: require('src/assets/lottie/mokafa-gift.json'),
    autoPlay: true,
    loop: false,
    speed: 1,
  },
  AddToCart: {
    source: require('src/assets/lottie/addToCart.json'),
    autoPlay: false,
    loop: false,
    resizeMode: 'cover',
  },
  CartGiftBox: {
    source: require('src/assets/lottie/CartGiftBox.json'),
    loop: true,
    resizeMode: 'cover',
  },
  AddToCartLoader: {
    source: require('src/assets/lottie/add_to_cart_loader.json'),
    autoPlay: true,
    loop: true,
    resizeMode: 'cover',
  },
  EidConfetti: {
    source: require('src/assets/lottie/eid_game_confetti.json'),
    speed: 0.6,
    autoPlay: true,
    loop: true,
  },
  PullToRefreshLight: {
    source: require('src/assets/lottie/Urpay_Loader_lottie.json'),
    autoPlay: false,
    loop: false,
    speed: 1,
    resizeMode: 'cover',
  },
  PullToRefreshDark: {
    source: require('src/assets/lottie/Urpay_Loader_Blue.json'),
    autoPlay: false,
    loop: false,
    speed: 1,
    resizeMode: 'cover',
  },
  LightBackground: {
    source: require('src/assets/lottie/light_bg.json'),
    autoPlay: true,
    loop: true,
    speed: 1,
    resizeMode: 'cover',
  },
  DarkBackground: {
    source: require('src/assets/lottie/dark_bg.json'),
    autoPlay: true,
    loop: true,
    speed: 1,
    resizeMode: 'cover',
  },
  KidBackground: {
    source: require('src/assets/lottie/kid_bg.json'),
    autoPlay: true,
    loop: true,
    speed: 1,
    resizeMode: 'cover',
  },
  PremiumBackground: {
    source: require('src/assets/lottie/premium_bg.json'),
    autoPlay: true,
    loop: true,
    speed: 1,
    resizeMode: 'cover',
  },
  UrpayLoading: {
    source: require('src/assets/lottie/urpay_loading.json'),
    autoPlay: true,
    loop: true,
    speed: 1,
  },
  BraceletNFC: {
    source: require('src/assets/lottie/BraceletNFC-2.json'),
    autoPlay: true,
    loop: true,
    speed: 1,
  },
  RevampGiftIntro: {
    source: require('src/assets/lottie/RevampGiftIntro.json'),
    autoPlay: true,
    loop: true,
    speed: 1,
  },
  RevampGiftDetail: {
    source: require('src/assets/lottie/RevampGiftDetail.json'),
    autoPlay: false,
    loop: false,
    speed: 1,
  },
  last_success: {
    source: require('src/assets/lottie/last_success.json'),
    autoPlay: false,
    loop: false,
    speed: 1,
  },
  MORENAV: {
    source: require('src/assets/lottie/tabbar/Discover.json'),
    autoPlay: false,
    loop: false,
    speed: 1.5,
  },
  MarketPlace: {
    source: require('src/assets/lottie/tabbar/Store.json'),
    autoPlay: false,
    loop: false,
    speed: 1.5,
  },
  Beneficiaries: {
    source: require('src/assets/lottie/tabbar/Transfer.json'),
    autoPlay: false,
    loop: false,
    speed: 1.5,
  },
  DashboardHome: {
    source: require('src/assets/lottie/tabbar/Home.json'),
    autoPlay: false,
    loop: false,
    speed: 1.5,
  },
  Payments: {
    source: require('src/assets/lottie/tabbar/Payment.json'),
    autoPlay: false,
    loop: false,
    speed: 1.5,
  },
  Landing_oneStop: {
    source: require('src/assets/lottie/onboarding/Landing_oneStop.json'),
    autoPlay: true,
    loop: true,
    speed: 1,
  },
  Landing_rocket: {
    source: require('src/assets/lottie/onboarding/Landing_rocket.json'),
    autoPlay: true,
    loop: true,
    speed: 1,
  },
  Landing_walletAndCoins: {
    source: require('src/assets/lottie/onboarding/Landing_walletAndCoins.json'),
    autoPlay: true,
    loop: true,
    speed: 1,
  },
  SkeletonPlaceholder: {
    source: require('src/assets/lottie/onboarding/SkeletonPlaceholder.json'),
    autoPlay: true,
    loop: true,
    speed: 1,
    resizeMode: 'cover',
  },
};
