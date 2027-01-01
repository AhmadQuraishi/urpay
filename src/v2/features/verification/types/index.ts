import {LabelTranslationType} from 'src/v2/components/atoms/text';
import {TextStyle} from 'react-native';
import {IButtonProps} from 'src/v2/components/atoms/button';

export enum VerificationScreenNames {
  MAIN_VERIFICATION = 'MainVerification',
  NAFATH_VERIFICATION = 'NafathVerification',
  TAHAQOQ_VERIFICATION = 'TahaqoqVerification',
  KID_PROFILE_KYC = 'KidProfileKYC',
  MULTI_STEP_KYC = 'MultiStepKyc',
  REGISTRATION_THROUGH_PARENT = 'RegistrationThroughParentVerification',
  AUTH_ENABLE_NOTIFICATIONS = 'Auth_EnableNotifications',
}

export interface IStep {
  label: LabelTranslationType;
  actionButton?: {
    label: LabelTranslationType;
    size: string;
    icon: string;
    action: () => void;
    type: IButtonProps['type'];
  };
}

export interface ITimeline {
  steps: IStep[];
  stepperCircleColor?: string;
  stepperCircleTextStyle?: TextStyle;
}

export interface IVerificationProps {
  icon: string | any;
  title: string;
  description: string;
  status: string;
  isVerified?: boolean;
  Page: VerificationScreenNames;
  useV2Icon?: boolean;
  timeline?: ITimeline;
}

export interface IMultiStepVerificationProps {
  nafathVerified: boolean;
  actionButton: () => void;
  currentPage: number;
  isAKid: boolean;
  submitting: boolean;
  onBack: () => void;
  mainPageIndex: number;
  nafathIndex: number;
  kycIndex: number;
  preReg: boolean;
  nafathSuccess: boolean;
  activeStep: number;
  close: () => void;
}

export interface IVerificationStates {
  setPageClicked: number;
  setActiveVerificationStep: (step: VerificationScreenNames | null) => void;
  activeStep: number;
  kycVerified: boolean;
  nafathVerified: boolean;
  setNafathVerified: (verified: boolean) => void;
  close: () => void;
  isVerified: any;
  submitting: boolean;
  backToMain: number;
  nafathBodyRes: any;
  setNfathSuccess: (success: boolean) => void;
  setNafathBodyRes: any;
  nafathSuccess: boolean;
  isInRegistration?: boolean;
  isKidDashboard?: boolean;
  onBack: () => void;
  actionButton: () => void;
  getRules: () => Promise<void>;
  isNafathNeeded?: boolean;
  setSubmitting: (submitting: boolean) => void;
}
