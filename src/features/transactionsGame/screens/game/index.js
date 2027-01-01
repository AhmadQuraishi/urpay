//@flow
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import Animated, {FadeInDown} from 'react-native-reanimated';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import moment from 'moment';

import {AppHeader} from 'src/components/AppHeaderV2';
import Button from 'src/components/ButtonV2';
import Icon from 'src/components/IconsV2';
import {ListItem} from 'src/components/MenuListItem';
import {StrokeText} from 'src/features/eidAlFitrGame2025/components/StrokeText';
import RankBanner from 'src/features/gameContainer/screens/successScreen/components/rankBanner';
import {
  InstructionsModal,
  ShareReward,
} from 'src/features/transactionsGame/components';
import {useContent} from 'src/features/transactionsGame/screens/game/useContent';
import {
  GAME_STATE,
  GAME_TYPE,
} from 'src/features/transactionsGame/util/constants';
import {useTransactionsGameConfig} from 'src/features/transactionsGame/util/useTransactionsGameConfig';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'src/util';
import type {ScreenProps} from 'src/features/sadad/types';
import type {TransactionGameType} from 'src/features/transactionsGame/api/types';
import type {GameType} from 'src/features/transactionsGame/util/types';

import {Box} from './components/box';
import {SCREEN_WIDTH} from './constants';
import style from './styles';
import {useController} from './useController';
import LottieView from 'src/components/LottieView';

type Props = {
  item: TransactionGameType,
  percentages: number[],
  gameType: GameType,
};

const {width, height} = Util.Functions.GetDeviceDimensions();

const TransactionsGame = (props: ScreenProps<Props>): React.Node => {
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();

  const {bottom, top} = useSafeAreaInsets();
  const {t} = useTranslation();

  const {route} = props;
  const {item = {}, percentages = [], gameType} = route.params || {};

  const {
    gameState,
    setGameState,
    onStartGame,
    order,
    leftIcon,
    rightIcon,
    onBoxPress,
    handleShuffle,
    selectedBox,
    boxData,
    modalRef,
    isShareSheet,
    setIsShareSheet,
    result,
    onPressDone,
  } = useController();

  const {prizeGameMPValue} = useTransactionsGameConfig();

  const content = useContent({result, gameType, prizeGameMPValue});

  const {rewardWon, rewardBoxValue} = result || {};

  return (
    <View style={[styles.container, {paddingBottom: bottom || 10, paddingTop: top}]}>
      {!!selectedBox && rewardWon > 0 && (
        <View pointerEvents={'none'} style={styles.confettiContainer}>
          <LottieView name="Confetti" style={styles.confetti} loop={false} />
        </View>
      )}
      <Icon
        name={'CashbackGameBG'}
        width={width}
        height={height}
        style={StyleSheet.absoluteFill}
      />
      <AppHeader
        headerBackground={'transparent'}
        headerText={content.header}
        leftIcon={leftIcon}
        rightIcon={rightIcon}
        type="ACTION"
      />
      <View style={styles.content}>
        <RankBanner
          headerTitle={content.title1}
          contentTitle={content.title2}
        />
        {gameType === GAME_TYPE.CASHBACK && (
          <ListItem
            disabled
            icon={{
              bgColor: AppStylesV2.new_color_42,
              color: AppStylesV2.content_inverted,
              name: 'inStore',
            }}
            type={'amount'}
            amount={{
              amount: item.transactionAmount,
              currency: t('general.sar'),
              amountColor: AppStylesV2.content_negative,
            }}
            text={item.merchantName}
            textProps={{numberOfLines: 1}}
            subText={moment(item.transactionDatetime).format('DD.MM.YYYY')}
            subTextStyle={styles.itemSubtext}
            containerStyle={styles.transactionItem}
            withBorderBottom={false}
          />
        )}
        <View style={styles.instructions}>
          <View style={{opacity: selectedBox ? 1 : 0}}>
            <StrokeText
              withShadow={false}
              style={styles.rewardText}
              colorStroke="black"
              strokeWidth={3}
              width={SCREEN_WIDTH}
              height={38}
              textAnchor="middle">
              {content.winText1}
            </StrokeText>
            <StrokeText
              withShadow={false}
              style={styles.rewardText}
              colorStroke="black"
              strokeWidth={3}
              width={SCREEN_WIDTH}
              height={38}
              textAnchor="middle">
              {content.winText2}
            </StrokeText>
          </View>
        </View>
        <View style={styles.boxContainer}>
          {order.map((box, index) => {
            return (
              <Box
                key={`${route.key}-${box}`}
                box={box}
                isLastBox={index === order.length - 1}
                gameState={gameState}
                rewardWon={rewardBoxValue}
                handleShuffle={handleShuffle}
                setGameState={setGameState}
                selectedBox={selectedBox}
                onPress={onBoxPress}
                gameType={gameType}
                data={boxData[box]}
                percentages={percentages}
                prizeGameMPValue={prizeGameMPValue}
              />
            );
          })}
        </View>
        {gameState === GAME_STATE.READY && gameType === GAME_TYPE.PRIZE && (
          <Animated.View entering={FadeInDown.delay(300)} style={styles.button}>
            <Button label={t('Shuffle.Button')} action={onStartGame} />
          </Animated.View>
        )}
        {gameState === GAME_STATE.PLAYED && (
          <Animated.View
            entering={FadeInDown.delay(1000)}
            style={styles.button}>
            <Button label={content.buttonLabel} action={onPressDone} />
          </Animated.View>
        )}
      </View>
      <InstructionsModal modalRef={modalRef} />
      {isShareSheet && (
        <ShareReward
          title={t('neoCards.GameT.Title1')}
          description={t('neoCards.GameT.Des1')}
          icon={content.box}
          reward={rewardWon}
          onDone={() => setIsShareSheet(false)}
        />
      )}
    </View>
  );
};

export default TransactionsGame;
