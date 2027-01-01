import {t} from 'i18next';
import {View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

import GameAppHeader from '../components/gameAppHeader';
import HeaderWithAnimation from '../components/headerWithAnimation';
import ButtonWithTimer from './components/buttonWithTimer';
import Container from './components/container';
import ContainerHeader from './components/containerHeader';
import Header from './components/header';
import TermsAndConditions from './components/termsAndConditions';
import useController from './controller';

const OnBoarding = ({route}) => {
  const style = useStyle(styles);
  const {
    data,
    isTermsAccepted,
    setIsTermsAccepted,
    isGameStarted,
    setGameStarted,
    goBack,
    screenSize,
    startGameAction,
    isEligiable,
    backgroundImage,
    isGameActive,
    wasGameStarted,
  } = useController();

  return (
    <HeaderWithAnimation
      height={screenSize.height / 2.5}
      headerComponent={
        <View style={{zIndex: 1}}>
          <GameAppHeader
            position="relative"
            headerText={t(data.header)}
            leftIcon={{name: 'ArrowLeft', action: goBack}}
          />
        </View>
      }
      listProps={{
        bounces: false,
        ListHeaderComponent: (
          <>
            <Header
              header={data.header}
              title={data.title}
              subTitle={data.description}
              frImage={
                isGameStarted || wasGameStarted
                  ? data.forgroundStartedImage
                  : data.forgroundNotStartedImage
              }
              bgImage={backgroundImage}
            />

            <View style={style.container}>
              <ContainerHeader title={t('AdhaEid.Dash.Title1')} />
              <Container instructions={data.instructions} />
              {!route?.params?.isHidden && (
                <>
                  {isGameStarted && (
                    <TermsAndConditions
                      setIsTermsAccepted={setIsTermsAccepted}
                    />
                  )}
                  <View style={style.buttonContainer}>
                    <ButtonWithTimer
                      isTermsAccepted={isTermsAccepted}
                      setGameStarted={setGameStarted}
                      startGameAction={startGameAction}
                      isGameStarted={
                        (isGameStarted && isEligiable) ||
                        (isGameActive && isEligiable === false)
                      }
                    />
                  </View>
                </>
              )}
            </View>
          </>
        ),
      }}
    />
  );
};

export default OnBoarding;
