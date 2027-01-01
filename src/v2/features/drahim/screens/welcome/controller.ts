import { useCallback, useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { getScaleSize, getScreenWidth } from 'urpay/utils/dimensionsUtil';
import languageUtil from 'urpay/utils/languageUtil';
import { PrivateRoutes } from '../../../../routes/RoutesList';
import { useCreationContext } from '../kyc/context/creationContext';
import { DRAHIM_USER_STATUS } from '../../api/constants';

type WelcomeStatusVisual =
  | { type: 'image'; name: string; width: number; height: number }
  | { type: 'avatar'; iconName: string };

type WelcomeStatusConfig = {
  visual: WelcomeStatusVisual;
  headerLabel?: { key: string };
  title: { key: string };
  description: { key: string };
  showFooter: boolean;
  buttonLabel?: { key: string };
  extraTopSpacing?: boolean;
};

const WELCOME_STATUS_CONFIG: Record<string, WelcomeStatusConfig> = {
  [DRAHIM_USER_STATUS.NOT_EXIST]: {
    visual: {
      type: 'image',
      name: 'drahimWelcome',
      width: getScreenWidth() - 32,
      height: getScaleSize(200),
    },
    headerLabel: { key: 'neopWallet&Vas.DarahimOnB.Header' },
    title: { key: 'neopWallet&Vas.DarahimOnB.Title' },
    description: { key: 'neopWallet&Vas.DarahimOnB.Description' },
    showFooter: true,
    buttonLabel: { key: 'Apply.Button' },
  },
  [DRAHIM_USER_STATUS.BLOCKED]: {
    visual: {
      type: 'image',
      name: 'DrahimRejected',
      width: getScaleSize(262),
      height: getScaleSize(262),
    },
    title: { key: 'neopWallet&Vas.Rejected.Title' },
    description: { key: 'neopWallet&Vas.Rejected.Description' },
    showFooter: false,
    extraTopSpacing: true,
  },
  [DRAHIM_USER_STATUS.UNDER_REVIEW]: {
    visual: { type: 'avatar', iconName: 'DrahimUnderReview' },
    title: { key: 'neopWallet&Vas.UnderReview.Title' },
    description: { key: 'neopWallet&Vas.UnderReview.Description' },
    extraTopSpacing: true,
    showFooter: false,
  },
};

const useWelcomeController = () => {
  const navigation = useNavigation<any>();
  const { userStatus, userStatusLoading: isLoading, acceptedTermIds, setAcceptedTermIds } =
    useCreationContext();

  const config = useMemo(
    () =>
      WELCOME_STATUS_CONFIG[userStatus?.userStatus ?? ''] ??
      WELCOME_STATUS_CONFIG[DRAHIM_USER_STATUS.NOT_EXIST],
    [userStatus]
  );

  const headerProps = {
    closeIndicator: 'POP' as const,
    ...(!isLoading && config.headerLabel ? { headerLabel: config.headerLabel } : {}),
  };

  const urlTerms = useMemo(
    () =>
      (userStatus?.terms ?? [])
        .map((term) => ({
          id: term.termId,
          title: languageUtil.translate({ en: term.termTitleEn, ar: term.termTitleAr }),
          url: languageUtil.translate({ en: term.termUrlEn, ar: term.termUrlAr }) || undefined,
        }))
        .filter((term) => term.url),
    [userStatus]
  );

  const [checkedTermIds, setCheckedTermIds] = useState<Set<string>>(new Set());

  const onToggleTerm = useCallback((id: string) => {
    setCheckedTermIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const onApply = useCallback(() => {
    setAcceptedTermIds([...acceptedTermIds, ...Array.from(checkedTermIds)]);
    navigation.navigate(PrivateRoutes.DRAHIM.PERSONAL_INFORMATION);
  }, [navigation, checkedTermIds, acceptedTermIds, setAcceptedTermIds]);

  const footerProps = useMemo(() => {
    if (!config.showFooter) {
      return undefined;
    }

    const allTermsAccepted =
      urlTerms.length === 0 || urlTerms.every((term) => checkedTermIds.has(term.id));

    return {
      primaryButton: {
        label: config.buttonLabel ?? { key: 'Apply.Button' },
        onPress: onApply,
        disabled: !allTermsAccepted,
      },
    };
  }, [config, onApply, urlTerms, checkedTermIds]);

  return {
    headerProps,
    footerProps,
    visual: config.visual,
    title: config.title,
    description: config.description,
    extraTopSpacing: config.extraTopSpacing,
    terms: urlTerms,
    checkedTermIds,
    onToggleTerm,
    isLoading,
  };
};

export default useWelcomeController;
