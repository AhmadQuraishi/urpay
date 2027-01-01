import {useCallback, useContext, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {Linking} from 'react-native';
import {useSelector} from 'react-redux';
import {
  getUserUpgradeConsumerRules,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils';
import {isNafathAppInstalled, nafathAppUri, nafathStoreUrl} from '../constants';
import {useTheme} from 'src/Theme/useTheme';
import {
  IVerificationProps,
  VerificationScreenNames,
  IVerificationStates,
} from '../types';
import {
  useMultiStepFlow,
  MultiStepFlowContextType,
} from 'src/v2/components/templates/screens/screenWithMultiSteps';
import {VerificationContext} from '../context';

interface IReturnType {
  verificationSteps: IVerificationProps[];
  isNafathNeeded: boolean;
  isParentVerificationNeeded: boolean;
  multiStepContext: MultiStepFlowContextType<
    VerificationScreenNames,
    IVerificationStates
  >;
}

export const useVerificationSteps = (): IReturnType => {
  const {t} = useTranslation();
  const upgradeConsumerRules = useSelector(getUserUpgradeConsumerRules);
  const userWallets = useSelector(getUserWallets);
  const {AppStylesV2} = useTheme();
  const multiStepContext = useMultiStepFlow<
    VerificationScreenNames,
    IVerificationStates
  >(VerificationContext);
  const isNafathNeeded = useMemo(
    () =>
      (!multiStepContext?.isVerified?.requiresParentVerification &&
        !upgradeConsumerRules?.requiresNafath &&
        !multiStepContext?.isVerified?.requiresTahakook) ||
      (upgradeConsumerRules?.requiresNafath &&
        !multiStepContext?.isVerified?.hasPendingLinkToFamilyRequest),
    [
      multiStepContext?.isVerified?.hasPendingLinkToFamilyRequest,
      multiStepContext?.isVerified?.requiresParentVerification,
      upgradeConsumerRules?.requiresNafath,
      multiStepContext?.isVerified?.requiresTahakook,
    ]
  );

  const isTahakookNeeded = useMemo(
    () =>
      !upgradeConsumerRules?.requiresNafath &&
      (multiStepContext?.isVerified?.requiresTahakook ||
        userWallets[0]?.tier === Util.Constants.TIERS_LIST.requiresTahakook),
    [
      userWallets[0]?.tier,
      multiStepContext?.isVerified?.requiresTahakook,
      upgradeConsumerRules?.requiresNafath,
    ]
  );

  const isParentVerificationNeeded = useMemo(
    () =>
      multiStepContext?.isVerified?.requiresParentVerification &&
      !multiStepContext?.isVerified?.hasPendingLinkToFamilyRequest,
    [
      multiStepContext?.isVerified?.requiresParentVerification,
      multiStepContext?.isVerified?.hasPendingLinkToFamilyRequest,
    ]
  );

  const handleButtonPress = useCallback(async () => {
    const supported = await isNafathAppInstalled();
    await Linking.openURL(
      supported ? nafathAppUri || '' : nafathStoreUrl || ''
    );
  }, []);

  const verificationSteps: IVerificationProps[] = useMemo(() => {
    const steps: IVerificationProps[] = [];
    if (isNafathNeeded) {
      steps.push({
        icon: require('../../../../assets/img/nafath.png'),
        title: t('LoginReg.Verification1.OptionTitle1'),
        description: t('LoginReg.Verification1.OptionDescription1'),
        status: !upgradeConsumerRules?.requiresNafath
          ? t('LoginReg.Verification1.Status1')
          : t('LoginReg.Verification1.Status2'),
        isVerified: !upgradeConsumerRules?.requiresNafath,
        Page: VerificationScreenNames.NAFATH_VERIFICATION,
        timeline: {
          stepperCircleColor: AppStylesV2.background_default,
          stepperCircleTextStyle: {
            color: AppStylesV2.content_paragraph,
          },
          steps: [
            {
              label: t('LoginReg.AllSet.Option1'),
              actionButton: {
                label: {key: 'Install.Button'},
                size: 'small',
                icon: 'DownloadV2',
                action: handleButtonPress,
                type : 'secondary_default'
              },
            },
            {label: t('LoginReg.AllSet.Option2')},
            {label: t('LoginReg.AllSet.Option3')},
          ],
        },
      });
    }
    if (isTahakookNeeded) {
      steps.push({
        useV2Icon: true,
        icon: 'TahaqoqV2',
        title: t('LoginReg.Verification1.OptionTitle2'),
        description: t('LoginReg.Verification1.OptionDescription2'),
        status: !multiStepContext?.isVerified?.requiresTahakook
          ? t('LoginReg.Verification1.Status1')
          : t('LoginReg.Verification1.Status2'),
        isVerified: !multiStepContext?.isVerified?.requiresTahakook,
        Page: VerificationScreenNames.TAHAQOQ_VERIFICATION,
      });
    }
    if (isParentVerificationNeeded) {
      steps.push({
        useV2Icon: true,
        icon: 'parentV2',
        title: t('LoginReg.LParent.Title'),
        description: t('LoginReg.LParent.Des'),
        status: multiStepContext?.isVerified?.hasPendingLinkToFamilyRequest
          ? t('LoginReg.Verification1.Status4')
          : t('LoginReg.Verification1.Status2'),
        isVerified: multiStepContext?.isVerified?.hasPendingLinkToFamilyRequest,
        Page: VerificationScreenNames.REGISTRATION_THROUGH_PARENT,
        timeline: {
          stepperCircleColor: AppStylesV2.background_default,
          stepperCircleTextStyle: {
            fontSize: 14,
            fontWeight: '600',
            color: AppStylesV2.background_light,
          },
          steps: [
            {label: t('LoginReg.LParent.Label1')},
            {label: t('LoginReg.LParent.Label2')},
            {label: t('LoginReg.LParent.Label3')},
          ],
        },
      });
    }
    return steps;
  }, [
    AppStylesV2,
    handleButtonPress,
    t,
    isNafathNeeded,
    isTahakookNeeded,
    isParentVerificationNeeded,
    upgradeConsumerRules?.requiresNafath,
    multiStepContext?.isVerified?.requiresTahakook,
    multiStepContext?.isVerified?.hasPendingLinkToFamilyRequest,
  ]);

  return {
    verificationSteps,
    isNafathNeeded,
    isParentVerificationNeeded,
    multiStepContext,
  };
};
