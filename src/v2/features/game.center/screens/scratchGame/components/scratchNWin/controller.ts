import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {Platform} from 'react-native';
import {debounce} from 'lodash';
import API from 'urpay/api';
import Sound from 'react-native-sound';
import {Util} from 'src/util';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
import {ScratchGameValues} from '../../controller';

const MINIMUM_SCRATCH_PERCENTAGE = 19;
const ScratchSound = require('src/assets/AY9P7J4-scratch-card-winner.wav');

type Props = {
  values?: ScratchGameValues;
  onSuccess?: () => void;
};

const useController = ({values, onSuccess}: Props) => {
  const viewShotRef = useRef<any>(null);
  const [scratchedPercent, setScratchedPercent] = useState(0);
  const [hasUserScratched, setHasUserScratched] = useState(false);
  const [winnerPlayback, setWinnerPlayback] = useState<Sound | null>(null);
  const [isRedeemed, setIsRedeemed] = useState(false);
  const [uri, setUri] = useState<string | undefined>(undefined);
  const [isHowToModalOpen, setIsHowToModalOpen] = useState(false);

  useEffect(() => {
    let playback: Sound;

    if (Platform.OS === 'ios') {
      playback = new Sound(ScratchSound, (error) => {
        if (error) {
          console.error('Failed to load scratch game sound:', error);
        }
      });
    } else {
      playback = new Sound(ScratchSound, Sound.MAIN_BUNDLE, (error) => {
        if (error) {
          console.error('Failed to load scratch game sound:', error);
        }
      });
    }

    setWinnerPlayback(playback);

    return () => {
      playback.stop();
      playback.release();
    };
  }, []);

  const pausePlaybackDebounced = useMemo(
    () =>
      debounce((player: Sound | null) => {
        player?.pause();
      }, 1000),
    []
  );

  useEffect(() => {
    return () => {
      pausePlaybackDebounced.cancel();
    };
  }, [pausePlaybackDebounced]);

  const updateRewardStatus = useCallback(async () => {
    if (!values?.transactionId) {
      console.error('Missing transactionId for scratch game reward update');
      return;
    }

    try {
      await API.API_Calls.Games.updateRewardStatus({
        redemptionStatus: 'PLAYED',
        transactionId: values.transactionId,
      });
      onSuccess?.();
    } catch (error) {
      console.error('Failed to update scratch game reward status:', error);
    }
  }, [onSuccess, values?.transactionId]);

  const isRevealed = useMemo(
    () => hasUserScratched && scratchedPercent >= MINIMUM_SCRATCH_PERCENTAGE,
    [hasUserScratched, scratchedPercent]
  );

  useEffect(() => {
    if (isRevealed && !isRedeemed) {
      setIsRedeemed(true);
      updateRewardStatus();
    }
  }, [isRedeemed, isRevealed, updateRewardStatus]);

  const onScratch = useCallback(
    (percentage: number) => {
      if (winnerPlayback && !winnerPlayback.isPlaying()) {
        winnerPlayback.play();
      }
      pausePlaybackDebounced(winnerPlayback);
      if (percentage > 0) {
        setHasUserScratched(true);
      }
      setScratchedPercent(percentage);
    },
    [pausePlaybackDebounced, winnerPlayback]
  );

  const isNotVoucher = useMemo(
    () => values?.voucherValue === 0 && !!values?.voucherName,
    [values?.voucherName, values?.voucherValue]
  );

  const titleLabel = useMemo<LabelTranslationType>(() => {
    if (scratchedPercent < MINIMUM_SCRATCH_PERCENTAGE) {
      return {key: 'InteGame.Scratch.Title'};
    }

    return {key: 'InteGame.Result.Title'};
  }, [scratchedPercent]);

  const descriptionLabel = useMemo<LabelTranslationType>(() => {
    if (scratchedPercent < MINIMUM_SCRATCH_PERCENTAGE) {
      return {key: 'InteGame.Scratch.Des4'};
    }

    if (isNotVoucher) {
      return {
        key: 'InteGame.Scratch.Des3',
        interpolationMap: {
          value: values?.voucherName || '',
        },
      };
    }

    return {
      key: 'InteGame.ScrachGResult.Des',
      interpolationMap: {
        value: values?.voucherValue || 0,
      },
    };
  }, [isNotVoucher, scratchedPercent, values?.voucherName, values?.voucherValue]);

  const providerLabel = useMemo<LabelTranslationType>(() => {
    switch (values?.mto) {
      case Util.Constants.TRANSFER_OPTIONS.WU:
        return {key: 'IntTransfer.Providers.Header3'};
      case Util.Constants.TRANSFER_OPTIONS.H2H:
        return {key: `beneficiaries.${Util.Constants.TRANSFER_OPTIONS.H2H}`};
      case Util.Constants.TRANSFER_OPTIONS.TRANSFAST:
        return {key: 'IntTransfer.TransferDet.Header4'};
      case Util.Constants.TRANSFER_OPTIONS.MONEYGRAM:
        return {key: `beneficiaries.${Util.Constants.TRANSFER_OPTIONS.MONEYGRAM}`};
      default:
        return '';
    }
  }, [values?.mto]);

  const providerIconName = useMemo(() => {
    if (values?.mto === Util.Constants.TRANSFER_OPTIONS.MONEYGRAM) {
      return 'MoneyGram';
    }
    if (values?.mto === Util.Constants.TRANSFER_OPTIONS.H2H) {
      return 'H2H';
    }
    if (values?.mto === Util.Constants.TRANSFER_OPTIONS.TRANSFAST) {
      return 'transfast';
    }
    if (values?.mto === Util.Constants.TRANSFER_OPTIONS.WU) {
      return 'WU';
    }

    return undefined;
  }, [values?.mto]);

  const voucherLabel = useMemo(() => {
    if (isNotVoucher) {
      return `${values?.voucherName || ''}`;
    }

    return `${values?.voucherValue || 0}`;
  }, [isNotVoucher, values?.voucherName, values?.voucherValue]);

  const onMaskImageLoaded = useCallback(() => {
    if (uri) {
      return;
    }

    viewShotRef.current
      ?.capture()
      .then((capturedUri: string) => {
        setUri(capturedUri);
      })
      .catch((error: unknown) => {
        console.error('Failed to capture scratch mask image:', error);
      });
  }, [uri]);

  const openHowToModal = useCallback(() => {
    setIsHowToModalOpen(true);
  }, []);

  const closeHowToModal = useCallback(() => {
    setIsHowToModalOpen(false);
  }, []);

  return {
    viewShotRef,
    uri,
    scratchedPercent,
    onScratch,
    onMaskImageLoaded,
    titleLabel,
    descriptionLabel,
    providerLabel,
    providerIconName,
    voucherLabel,
    isNotVoucher,
    isHowToModalOpen,
    openHowToModal,
    closeHowToModal,
    isRevealed,
  };
};

export default useController;
