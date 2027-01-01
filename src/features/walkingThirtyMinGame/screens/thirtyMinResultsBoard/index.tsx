import React from 'react';
import {StyleSheet, TouchableWithoutFeedback, View} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import Text from 'src/components/TextV2/TextV2';
import {AppHeader} from 'src/components/AppHeaderV2';
import Button from 'src/components/ButtonV2';
import ProgressCircle from './components/progressCircle';
import LeaderBoardList from './components/leaderBoardList';
import useController, {GameStatus} from './controller';
import {t} from 'i18next';
import {Loader} from 'src/components/Loader';
import {InfoCard} from 'src/components/InfoCard';

const ThirtyMinResultsBoard = () => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  const {
    isRefreshing,
    userData,
    data,
    disabled,
    hasData,
    isLoading,
    formattedTime,
    gameStatus,
    isOutOfZone,
    navToMap,
    startChallenge,
    close,
    onRefresh,
    navToOnBoarding,
  } = useController();

  if (isLoading) {
    return <Loader visible={isLoading} />;
  }

  return (
    <View style={styles.background}>
      <AppHeader
        headerText={t('WRGame.Rank.Header')}
        type="ACTION"
        leftIcon={{icon: 'InformationMap', action: navToOnBoarding}}
        rightIcon={[{icon: 'Cancel', action: close}]}
      />

      <View style={styles.contentContainer}>
        <Text weight="bold" color={AppStylesV2.content_inverted} size="46">
          {formattedTime}
        </Text>

        <View style={styles.metricsRow}>
          <ProgressCircle
            iconName="walkSteps"
            value={userData?.numberOfSteps?.toFixed?.(0) ?? 0}
            unit={t('WRGame.Zone.Label1')}
          />
          <ProgressCircle
            iconName="roadWay"
            value={`${userData?.kilometersWalked?.toFixed?.(2) ?? 0} km`}
            unit={t('WRGame.Zone.Label2')}
          />
          <ProgressCircle
            iconName="caloriesIcon"
            value={userData?.caloriesBurned?.toFixed?.(0) ?? 0}
            unit={t('WRGame.Zone.Label3')}
          />
        </View>

        <Button
          label={t(
            gameStatus === GameStatus.CONTINUE
              ? 'ResumeChallange.Button'
              : 'StartChallenge.Button'
          )}
          action={startChallenge}
          type="primary"
          size="medium"
          disabled={disabled}
          containerStyle={styles.button}
        />
      </View>
      {isOutOfZone ? (
        <TouchableWithoutFeedback onPress={navToMap}>
          <View style={{paddingHorizontal: 10, marginVertical: 16}}>
            <InfoCard
              message={t('WRGame.Zone.Hint')}
              textColor={AppStylesV2.banner_color_1}
              iconName={'WarningTriangle1'}
              bgColor={AppStylesV2.banner_bg_1}
              withIcon={true}
              showButton
              onButtonPress={navToMap}
              buttonLabel={t('WRGame.Zone.Button.Show')}
            />
          </View>
        </TouchableWithoutFeedback>
      ) : (
        <></>
      )}
      <View style={styles.leaderboardContainer}>
        <LeaderBoardList
          data={data}
          userData={userData}
          hasData={hasData}
          onRefreshList={onRefresh}
          isRefreshing={isRefreshing}
        />
      </View>
    </View>
  );
};

export default ThirtyMinResultsBoard;

const style = (AppStylesV2) =>
  StyleSheet.create({
    background: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
    },
    contentContainer: {
      width: '100%',
      alignItems: 'center',
      paddingVertical: 15,
      paddingHorizontal: 16,
      gap: 15,
      backgroundColor: AppStylesV2.background_action,
      borderBottomLeftRadius: 32,
      borderBottomRightRadius: 32,
    },
    metricsRow: {
      flexDirection: 'row',
      justifyContent: 'space-evenly',
      width: '100%',
    },
    button: {
      width: '100%',
    },
    leaderboardContainer: {
      flexShrink: 1,
    },
  });
