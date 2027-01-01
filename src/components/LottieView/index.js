import getTestId from 'urpay/utils/getTestId';
import React, {useImperativeHandle} from 'react';
import LottieView from 'lottie-react-native';
import languageUtil from 'urpay/utils/languageUtil';

const LottieViews = React.forwardRef((props, ref) => {
  const {style, name} = props;
  const animationRef = React.useRef(null);

  useImperativeHandle(ref, () => ({
    play: () => animationRef.current?.play?.(),
  }));

  switch (name) {
    case 'Animation_Splashscreen':
      return (
        <LottieView
          {...getTestId('LottieView.28b5fc93-9a03-44f7-b873-c0f0bbcdcd9f')}
          source={require('../../assets/lottie/Openload.json')}
          autoPlay
          loop={false}
          style={style}
        />
      );
    case 'SuccessAnimation':
      return (
        <LottieView
          ref={animationRef}
          onLayout={() => animationRef.current?.play()}
          {...getTestId('LottieView.8a85644b-0405-47b9-8795-98e38695dd41')}
          source={require('../../assets/lottie/SuccessNew.json')}
          autoPlay
          loop={false}
          style={[{height: 180, width: 180}, style]} // style should be at the end so that it can be customized from props
        />
      );
    case 'Animation_Rocket':
      return (
        <LottieView
          {...getTestId('LottieView.e8d7818c-f3dc-4374-bb3b-5947e9286bb6')}
          source={require('../../assets/lottie/18889-rocket-qualibrate.json')}
          speed={0.5}
          autoPlay
          loop
          style={style}
        />
      );
    case 'Animation_Fingerprint':
      return (
        <LottieView
          {...getTestId('LottieView.277dc2af-f93b-4183-8958-1c9815c575e6')}
          source={require('../../assets/lottie/2596-fingerprint-success.json')}
          speed={0.5}
          autoPlay
          loop
          style={style}
        />
      );
    case 'Animation_Notifications':
      return (
        <LottieView
          {...getTestId('LottieView.abcdab19-c5f5-4558-8a08-420fbbce0559')}
          source={require('../../assets/lottie/animation_notifiction_2.json')}
          speed={1}
          autoPlay
          loop
          style={style}
        />
      );
    case 'Animation_Payment_Success': // super old should be removed
      return (
        <LottieView
          {...getTestId('LottieView.d77abea3-5ed0-4889-89aa-f51cdba3f6a8')}
          source={require('../../assets/lottie/18923-payment-success.json')}
          autoPlay
          loop={false}
          style={style}
        />
      );
    case 'Animation_ComingSoon':
      return (
        <LottieView
          {...getTestId('LottieView.2fa3918d-6fab-458b-9c6e-abe3306af03d')}
          source={require('../../assets/lottie/ComingSoon.json')}
          speed={1}
          autoPlay
          loop={true}
          style={style}
        />
      );
    case 'Animation_TransactionSuccess': // super old should be removed
      return (
        <LottieView
          {...getTestId('LottieView.ccfc2f8f-54fe-47fd-b6ae-3b97dea86f10')}
          source={require('../../assets/lottie/16395-success.json')}
          speed={1}
          autoPlay
          loop={false}
          style={style}
        />
      );
    case 'Animation_Scanning':
      return (
        <LottieView
          {...getTestId('LottieView.a0c6edc4-16be-4ef3-927d-c60390d681fb')}
          source={require('../../assets/lottie/lf30_editor_scanning.json')}
          speed={1}
          autoPlay
          loop={true}
          style={style}
        />
      );
    case 'Animation_FaceId':
      return (
        <LottieView
          {...getTestId('LottieView.d909b999-234b-4271-a254-df8498006c01')}
          source={require('../../assets/lottie/31873-face-id-scan.json')}
          speed={1}
          autoPlay
          loop={true}
          style={style}
        />
      );
    case 'VerificationAnimation':
      return (
        <LottieView
          {...getTestId('LottieView.483a080b-482a-4e06-9e25-58153b01950f')}
          source={require('../../assets/lottie/verificationType.json')}
          speed={1}
          autoPlay
          loop={true}
          style={style}
        />
      );
    case 'Confetti':
      return (
        <LottieView
          {...getTestId('LottieView.f71e578f-f8b1-4ddf-9883-98393b9f728d')}
          ref={animationRef}
          source={require('../../assets/lottie/confetti_success.json')}
          speed={0.6}
          autoPlay={true}
          loop={true}
          style={style}
        />
      );
    case 'SheepParty': // confetti
      return (
        <LottieView
          {...getTestId('LottieView.21411d25-d307-4145-991b-8123acbef049')}
          source={require('../../assets/lottie/partyConfetti.json')}
          speed={0.4}
          autoPlay={true}
          loop={false}
          style={style}
        />
      );
    case 'Preparation':
      return (
        <LottieView
          {...getTestId('LottieView.63190c9b-1485-49da-9662-d06cb5ad3c48')}
          source={require('../../assets/lottie/preparation.json')}
          speed={1}
          autoPlay={true}
          loop={true}
          style={[style, {height: 100, width: 100}]}
        />
      );
    case 'WaitingForAcceptance':
      return (
        <LottieView
          {...getTestId('LottieView.8308d568-9fe7-4192-8bc1-75ed84762a03')}
          source={require('../../assets/lottie/waiting_for_acceptance.json')}
          speed={1}
          autoPlay={true}
          loop={true}
          style={[style, {height: 150, width: 150}]}
        />
      );
    case 'ReadyForPickUP':
      return (
        <LottieView
          {...getTestId('LottieView.aa67db21-aaeb-4394-a088-078d318e29e3')}
          source={require('../../assets/lottie/ready-for-pickup.json')}
          speed={1}
          autoPlay={true}
          loop={true}
          style={[style, {height: 150, width: 150}]}
        />
      );
    case 'Accepted':
      return (
        <LottieView
          {...getTestId('LottieView.67644dc2-ece6-4b01-81fe-2364c8c61265')}
          source={require('../../assets/lottie/Blue-c.json')}
          speed={1}
          autoPlay={true}
          loop={true}
          style={[style, {height: 140, width: 140}]}
        />
      );
    case 'madaCard': // duplicated
      return (
        <LottieView
          {...getTestId('LottieView.1545b9ab-f761-4541-8b1a-95aa454dda99')}
          source={require('../../assets/lottie/tutorial.json')}
          speed={1}
          autoPlay={false}
          loop={true}
          style={style}
        />
      );
    case 'IVRCALL_ANIMATION':
    case 'IVRCall':
      return (
        <LottieView
          {...getTestId('LottieView.429282ba-3a3b-46ff-bc00-8be7ab9219d6')}
          source={require('../../assets/lottie/IVRCALL.json')}
          speed={1}
          autoPlay={true}
          loop={true}
          style={style}
        />
      );
    case 'MoneySent': // to be removed
      return (
        <LottieView
          {...getTestId('LottieView.719124d4-1a86-4e0c-9085-266de39da982')}
          source={require('../../assets/lottie/Moneysent.json')}
          style={style}
          autoPlay
          loop={false}
        />
      );
    case 'SuccessBill': // to be removed
      return (
        <LottieView
          {...getTestId('LottieView.87529956-5090-4db8-9d06-65026dc11daa')}
          source={require('../../assets/lottie/bill.json')}
          style={style}
          autoPlay
          loop={false}
        />
      );
    case 'UrpayLogo':
      return (
        <LottieView
          {...getTestId('LottieView.582964d9-0fc2-4507-b22f-6874d8993748')}
          source={require('../../assets/lottie/urpaySplashNew.json')}
          autoPlay
          loop={false}
          style={style}
        />
      );
    case 'GiftBox':
      return (
        <LottieView
          ref={animationRef}
          source={require('../../assets/lottie/GiftBox.json')}
          style={style}
          loop={false}
          speed={1.4}
        />
      );
    case 'ActivityIndicator':
      return (
        <LottieView
          ref={animationRef}
          source={require('../../assets/lottie/Urpay_Loader_lottie.json')}
          style={style}
          autoPlay={true}
          loop={false}
          speed={1}
        />
      );
    case 'MokafaGift':
      return (
        <LottieView
          ref={animationRef}
          source={require('../../assets/lottie/mokafa-gift.json')}
          style={style}
          autoPlay={true}
          loop={false}
          speed={1}
        />
      );
    case 'AddToCart':
      return (
        <LottieView
          ref={animationRef}
          source={require('../../assets/lottie/addToCart.json')}
          style={style}
          autoPlay={false}
          loop={false}
          resizeMode="cover"
        />
      );
    case 'CartGiftBox':
      return (
        <LottieView
          ref={animationRef}
          source={require('../../assets/lottie/CartGiftBox.json')}
          style={style}
          loop={true}
          resizeMode="contain"
        />
      );
    case 'AddToCartLoader':
      return (
        <LottieView
          ref={animationRef}
          source={require('../../assets/lottie/add_to_cart_loader.json')}
          style={style}
          autoPlay={true}
          loop={true}
          resizeMode="cover"
        />
      );
    case 'IVRCallV2':
      return (
        <LottieView
          {...getTestId('LottieView.429282ba-3a3b-46ff-bc00-8be7ab9219d6')}
          source={require('../../assets/lottie/IVRCALLV2.json')}
          speed={1}
          autoPlay={true}
          loop={true}
          style={style}
        />
      );
    case 'EidConfetti':
      return (
        <LottieView
          {...getTestId('LottieView.f71e578f-f8b1-4ddf-9883-98393b9f728d')}
          ref={animationRef}
          source={require('../../assets/lottie/eid_game_confetti.json')}
          speed={0.6}
          autoPlay={true}
          loop={true}
          style={style}
        />
      );
    default:
      return null;
  }
});

export default React.memo(LottieViews);
