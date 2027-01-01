import React, {useCallback, useContext, useMemo} from 'react';
import {useNavigation} from '@react-navigation/core';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';
import Screen from 'src/v2/components/templates/screens/screen';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import {useStyle} from 'src/Theme/useStyle';
import {ScratchGameContext} from '../../context';
import {ScratchGameScreenNames} from '../../types';
import styles from './styles';

const PlayNow: React.FC = () => {
  const context = useContext(ScratchGameContext);
  const navigation = useNavigation<any>();
  const viewStyle = useStyle(styles);
  const iconSize = useMemo(() => getScreenWidth() / 1.2, []);
  const loading = context?.states?.loading || false;
  const onNoThanks = context?.states?.onNoThanks;
  const onPlayNow = context?.states?.onPlayNow;

  const handlePlayNow = useCallback(() => {
    onPlayNow?.();
    navigation.replace(ScratchGameScreenNames.SCRATCH_N_WIN);
  }, [navigation, onPlayNow]);

  const handleNoThanks = useCallback(() => {
    onNoThanks?.();
  }, [onNoThanks]);

  const headerProps = useMemo<IScreenHeaderProps>(
    () => ({
      closeIndicator: 'POP',
      headerLabel: {key: 'InteGame.Scratch.Header'},
    }),
    []
  );

  const footerProps = useMemo<IScreenFooterProps>(
    () => ({
      primaryButton: {
        label: {key: 'PlayNow.Button'},
        onPress: handlePlayNow,
        loading,
        disabled: loading,
      },
      secondaryButton: {
        label: {key: 'NoThanks.Button'},
        onPress: handleNoThanks,
        loading,
        disabled: loading,
      },
    }),
    [handleNoThanks, handlePlayNow, loading]
  );

  return (
    <Screen headerProps={headerProps} footerProps={footerProps}>
      <View style={viewStyle.content}>
        <Text label={{key: 'InteGame.ScrachG.Title'}} textSize="XL" style={viewStyle.title} />
        <Icon name="ScratchGameLogo" width={iconSize} height={iconSize} style={viewStyle.icon} />
        <Text
          label={{key: 'InteGame.ScrachG.Discreption'}}
          textSize="M"
          weight="light"
          align="center"
          style={viewStyle.description}
        />
      </View>
    </Screen>
  );
};

export default React.memo(PlayNow);
