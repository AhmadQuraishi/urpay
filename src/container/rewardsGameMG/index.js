import getTestId from 'urpay/utils/getTestId';
import React, { useRef } from 'react';
import { useNavigation } from '@react-navigation/core';
import {
  View,
  Dimensions,
  StatusBar,
  ActivityIndicator,
  I18nManager,
} from 'react-native';
import PageContainer from '../../components/PageContainer';
import WheelOfFortune from '../../components/WheelOfFortune';
import Icons from '../../components/Icons';
import API from '../../api';
import { SetToast } from 'urpay/redux/redux.actions';
import { useDispatch } from 'react-redux';
import TextV2 from '../../components/TextV2';
import { AppHeader } from '../../components/AppHeaderV2';
import { useTranslation } from 'react-i18next';
import { PageSpace } from '../../components/PageSpace/pageSpace';
import { SetIsTabsShowing } from 'urpay/redux/redux.actions';
import { PrivateRoutes as PRV_Routes } from '../../routes/RoutesList';
import { HowToRedeemModal } from './howToRedeemModal';
import { Util } from 'urpay/utils';
import LottieView from '../../components/LottieView';
import i18n from '../../i18next/i18n';
import { useTheme } from 'src/Theme/useTheme';
import Sound from 'react-native-sound';
// TODO: PLAY THE SOUND

const MG_WheelGamePlay = (props) => {
  const { AppStylesV2 } = useTheme();
  const navigation = useNavigation();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [loading, setLoading] = React.useState(false);
  const [winnerMember, setWinnerMember] = React.useState(null);
  const [isWinning, setIsWinning] = React.useState(false);
  const [showConfetti, setShowConfetti] = React.useState(false);
  const [isClose, setIsClose] = React.useState(false);
  const howToRedeemModal = useRef();
  const [rewardsDetails, setRewardsDetails] = React.useState();
  const { height } = Util.Functions.GetDeviceDimensions();
  let winningSound;
  React.useEffect(() => {
    getMGRewardsDetails();
  }, [props.route?.params]);

  React.useEffect(() => {
    winningSound = new Sound('money_prize.mp3', Sound.MAIN_BUNDLE, (error) => {
      if (error) {
        console.log('Failed to load the sound', error);
        return;
      }
      // if loaded successfully
    });
    dispatch(SetIsTabsShowing(false));
    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  }, []);

  React.useEffect(
    () => navigation.getParent()?.setOptions({ gestureEnabled: false }),
    [navigation, false]
  );

  const getColors = (id) => {
    switch (id) {
      case 'NAM355E9E':
      case 'ab4beb0d-6da6-11ee-a996-a8a1590ea707':
      case 'UBE308401':
      case 'ab4bf22b-6da6-11ee-a996-a8a1590ea707':
        return AppStylesV2.content_heading;
      case 'Lul39FFF':
      case 'ab4bf6da-6da6-11ee-a996-a8a1590ea707':
      case 'Go464E15':
      case 'ab4bf926-6da6-11ee-a996-a8a1590ea707':
        return AppStylesV2.content_inverted;
      case 'Hun253B6F':
      case 'ab4bf488-6da6-11ee-a996-a8a1590ea707':
        return '#FFCE00';
      case 'Noo289401':
      case 'ab4befa4-6da6-11ee-a996-a8a1590ea707':
        return '#FCEF0A';
      case 'Wey823B8F':
      case 'ab4bfdbc-6da6-11ee-a996-a8a1590ea707':
        return '#ED7422';
      case 'VIU4737C6':
      case 'ab4bfb72-6da6-11ee-a996-a8a1590ea707':
        return '#FFC61C';
      default:
        return AppStylesV2.primary;
    }
  };

  const values = React.useMemo(() => {
    let rewardsAmount = [];
    let unitsList = [];
    let brandName = [];
    let colors = [];
    rewardsDetails?.rewardsList.forEach((reward) => {
      const val = reward.offers[0].value.split(' ');
      rewardsAmount.push(val[0]);
      //let a = Number(reward.offers[0].value) < 2 ? 'SAR':'Month'
      ///unitsList.push(reward.offers[0].descriptionEn)
      unitsList.push(val[1] ?? 'SAR');
      brandName.push(reward.nameEn);
      colors.push(getColors(reward.id));
    });
    return {
      rewardsAmount: rewardsAmount,
      unitsList: unitsList,
      brandName: brandName,
      colors: colors,
    };
  }, [rewardsDetails]);

  const winnerIndex = React.useMemo(() => {
    let index = rewardsDetails?.rewardsList.findIndex(
      (item) => item.id === winnerMember?.tlcPartnerId
    );
    return index;
  }, [winnerMember, rewardsDetails]);

  const getMGRewardsDetails = async () => {
    setLoading(true);
    try {
      const [RewardDetails, WinnerDetails] = await Promise.all([
        API.API_Calls.MoneyGram.getMoneyGramRewardsDetails({}),
        //API.API_Calls.MoneyGram.getMoneyGramRewardsDetails({}),
        API.API_Calls.MoneyGram.getMoneyGramRewardsRedemptionID({
          mgReferenceNumber: props.route?.params?.refNum,
          tier: props.route?.params?.tier,
          transactionId: props.route?.params?.transactionReferenceId,
        }),
      ]);
      if (
        RewardDetails.withError === true ||
        WinnerDetails.withError === true
      ) {
        dispatch(
          SetToast(
            API.getErrorMessage(
              RewardDetails.errorCode || WinnerDetails.errorCode
            ),
            'danger'
          )
        );
        setLoading(false);
        onBack();
        return;
      }
      if (RewardDetails) {
        setRewardsDetails({
          campaignId: RewardDetails.body.campaignId,
          blueCollarMin: RewardDetails.body.blueCollarMinimumAmount,
          whiteCollarMin: RewardDetails.body.whiteCollarMinimumAmount,
          rewardsList:
            props.route?.params?.tier === 'WhiteCollar'
              ? RewardDetails.body.whiteCollarPartners
              : RewardDetails.body.blueCollarPartners,
        });
        //setWinnerMember({redemptionId:'10', tlcPartnerId: 'ab4bf488-6da6-11ee-a996-a8a1590ea707'})
      }
      if (WinnerDetails) {
        setWinnerMember({
          redemptionId: WinnerDetails.body?.redemptionId,
          tlcPartnerId: WinnerDetails.body?.tlcPartnerId,
        });
        //setWinnerMember({redemptionId:'10', tlcPartnerId: 'ab4bf488-6da6-11ee-a996-a8a1590ea707'})
      }
      setLoading(false);
    } catch (e) {
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      onBack();
      return;
    }
  };

  const renderPlayButton = () => {
    return (
      <Icons
        {...getTestId('Icons.aa50250c-cba9-4d68-9b35-424790f67cf8')}
        name={'startSpinImg'}
        width={60}
        height={60}
        style={{ top: 0, opacity: 1 }}
      />
    );
  };

  const whenTheGameFinishHandler = async (value, index) => {
    // if (isClose === false) {
    // setColor(colorCodes[winnerIndex]);
    setIsWinning(true);
    setShowConfetti(true);
    setTimeout(() => {
      setShowConfetti(false);
    }, 5000);
    // winningSound.play();
    //await getWinnerDetails();
    // }
  };

  const onBack = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: PRV_Routes.DASHBOARD.DASHBOARD }],
    });
    //navigation.navigate(PRV_Routes.DASHBOARD.SEND_MONEY_TO_INTERNATIONAL_BENEFICIARY);
    setIsWinning(false);
  };
  return (
    <>
      {loading ? (
        <View
          {...getTestId('View.638d9f07-0669-46a4-928a-4c0e98d64359')}
          style={{
            flex: 1,
            alignItems: 'center',
            backgroundColor: AppStylesV2.background_default,
          }}
        >
          <AppHeader
            style={{ zIndex: 400, paddingTop: StatusBar.currentHeight }}
            headerText={t('InteGame.Game1.Header')}
            bgColor={AppStylesV2.background_default}
            rightIcon={[{ icon: 'Cancel', action: onBack }]}
          />
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.f84744bd-02d9-438f-98bf-37aad91c7c6c'
            )}
            size={'large'}
            style={{ paddingTop: 100 }}
            color={AppStylesV2.content_paragraph}
          />
        </View>
      ) : (
        <View
          {...getTestId('View.18872a29-70c8-4081-92f3-b3e8b1613e39')}
          style={{ height: height + 100 }}
        >
          <PageContainer
            {...getTestId('PageContainer.9059f8b2-1891-488a-b067-0b56acf24ddd')}
            withPadding={false}
            withBottomPadding={false}
            style={{
              height: height,
              alignSelf: 'stretch',
              backgroundColor: AppStylesV2.background_default,
            }}
          >
            {/* <View style={styles.box}> */}
            <AppHeader
              style={{ zIndex: 400, paddingTop: StatusBar.currentHeight }}
              headerText={t('InteGame.Game1.Header')}
              bgColor={AppStylesV2.background_default}
              rightIcon={[{ icon: 'Cancel', action: onBack }]}
            />
            <>
              {showConfetti === true && ( // <Icons
                //     name={'Confetti'}
                //     style={{
                //         zIndex: 300,
                //         position: 'absolute',
                //         top: 0,
                //         left: -30,
                //         width: 600,
                //         height: 650,
                //     }}
                // />
                <LottieView
                  {...getTestId('Icons.314b9d8d-2f4a-4179-9233-9de70485fe83')}
                  name={'Confetti'}
                  style={{
                    zIndex: 300,
                    position: 'absolute',
                    top: 10,
                    left: -30,
                    width: 600,
                    height: 650,
                  }}
                  //style={{position: 'absolute', width: '100%', height: '100%'}}
                />
              )}
              <View
                {...getTestId('View.6d8d5c55-da85-4f45-9746-9389229c0fa0')}
                style={{
                  flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <PageSpace
                  {...getTestId(
                    'PageSpace.457a2a2a-c4db-4406-8d20-207656eb8a01'
                  )}
                  size={60}
                />
                <Icons
                  {...getTestId('Icons.8a7269b2-9bc1-44d2-a1b2-fb3022eb208e')}
                  name={'MoneyGramLogo'}
                  height={20}
                  width={20}
                  fill={AppStylesV2.content_negative}
                />
                <PageSpace
                  {...getTestId(
                    'PageSpace.28a4ab00-7da7-4ce1-9b0c-e546d4dc0dae'
                  )}
                  size={4}
                  isHorizontal={true}
                />
                <TextV2
                  {...getTestId('TextV2.9ad97962-d7ea-4365-ad34-e7774ae66de8')}
                  size={'12'}
                  weight={'bold'}
                  align={'center'}
                  color={AppStylesV2.content_heading}
                >
                  MoneyGram
                </TextV2>
              </View>
              {/* <View style={{flex: 1, alignSelf: 'stretch'}}> */}
              <View
                {...getTestId('View.f7f90e3e-4337-4088-bafd-c1f825f5c4d5')}
                style={{
                  height: height * 0.23,
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingHorizontal: AppStylesV2.page_padding,
                }}
              >
                {isWinning === true ? (
                  <View
                    {...getTestId('View.1151767b-172a-409e-b95f-2801b2912571')}
                    style={{
                      flex: 1,
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <PageSpace
                      {...getTestId(
                        'PageSpace.dfdc7f65-37c1-486e-b9db-d4fd0f5f5f91'
                      )}
                      size={20}
                    />
                    <View
                      {...getTestId(
                        'View.ecc38416-22f1-4ca4-8749-027e98b9f8f5'
                      )}
                      style={{
                        justifyContent: 'center',
                        alignItems: 'center',
                        //flexDirection: 'row',
                      }}
                    >
                      <TextV2
                        {...getTestId(
                          'TextV2.d451542a-0121-495a-8831-0d16c6445c31'
                        )}
                        size={'46'}
                        weight={'light'}
                        align={'center'}
                        color={AppStylesV2.content_heading}
                      >
                        {t('InteGame.Result.Title')}
                      </TextV2>
                      <PageSpace
                        {...getTestId(
                          'PageSpace.0656b6ca-afa0-4c73-a531-c84003f1decc'
                        )}
                      />
                      <TextV2
                        {...getTestId(
                          'TextV2.78817f42-7850-4437-83b6-164968606ea4'
                        )}
                        size={'24'}
                        weight={'light'}
                        align={'center'}
                        color={AppStylesV2.content_paragraph}
                      >
                        {t('InteGame.Result.Description', {
                          amount: `${values?.rewardsAmount[winnerIndex]} ${values?.unitsList[winnerIndex]}`,
                        })}

                        {/*{i18n.language === 'ar' ? rewardsDetails?.rewardsList[winnerIndex]?.offers[0]?.descriptionAr : rewardsDetails?.rewardsList[winnerIndex]?.offers[0]?.descriptionEn}*/}
                      </TextV2>
                    </View>
                    <HowToRedeemModal
                      {...getTestId(
                        'HowToRedeemModal.d774bc0c-cc52-418d-b553-5c15207f183f'
                      )}
                      ref={howToRedeemModal}
                    />
                  </View>
                ) : (
                  <>
                    <TextV2
                      {...getTestId(
                        'TextV2.f3b11482-dbd9-4a16-aad2-8f1eedfb7f24'
                      )}
                      size={40}
                      weight={'light'}
                      align={'center'}
                      color={'black'}
                    >
                      {t('InteGame.Game1.Title')}
                    </TextV2>
                    <TextV2
                      {...getTestId(
                        'TextV2.5dd38ec2-4dba-4582-8087-b4e955b37c26'
                      )}
                      size={22}
                      weight={'light'}
                      align={'center'}
                      color={AppStylesV2.content_paragraph}
                    >
                      {t('InteGame.Game1.Description')}
                    </TextV2>
                  </>
                )}
              </View>
              <WheelOfFortune
                {...getTestId(
                  'WheelOfFortune.d20e7e3d-4ae9-4896-91dc-311753091f8a'
                )}
                rewards={values?.rewardsAmount ?? []}
                contactsLimit={8}
                knobSize={25}
                borderWidth={20}
                innerRadius={10}
                duration={2900}
                backgroundColor={'transparent'}
                textAngle={'horizontal'}
                onRef={(ref) => {}}
                winner={winnerIndex}
                playButton={() => {
                  return renderPlayButton();
                }}
                colors={values?.colors}
                borderColor={'#01467A'}
                getWinner={whenTheGameFinishHandler}
                //getValues={handleValues}
                contacts={values?.brandName}
                descSize={10}
                unit={values?.unitsList}
              />
            </>
          </PageContainer>
        </View>
      )}
    </>
  );
};

export default MG_WheelGamePlay;
