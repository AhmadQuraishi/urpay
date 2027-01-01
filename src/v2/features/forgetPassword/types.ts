// Screen names for forget password flow
export enum ForgetPasswordScreens {
  OTP = 'OTPScreen',
  QUESTION = 'QuestionScreen',
  PASSCODE = 'PasscodeScreen',
  CONFIRM_PASSCODE = 'ConfirmPasscodeScreen',
}

// State interface for forget password flow
export interface IForgetPasswordState {
  mobile?: string;
  poiNumber?: string;
  otpRef?: string;
  otpToken?: string;
  passcode?: string;
  dateOfBirth?: string;
  dateOfBirthHijri?: string;
  isHijri?: boolean;
  onSuccess?: () => void;
  onCancel?: () => void;
  titleSetter?: (title: string) => void;
  submitting?: boolean;
  error?: string | null;
}

// Screen-specific props
export interface IOTPScreenProps {
  onSubmit: (otp: string) => Promise<void>;
  onResend: () => Promise<void>;
  onCancel: () => void;
  submitting: boolean;
  error?: string | null;
}

export interface IQuestionScreenProps {
  onSubmit: (data: {dateOfBirth: string; isHijri?: boolean}) => Promise<void>;
  onCancel: () => void;
  submitting: boolean;
  error?: string | null;
}

export interface IPasscodeScreenProps {
  onSubmit: (passcode: string) => Promise<void>;
  onCancel: () => void;
  submitting: boolean;
  error?: string | null;
}

export interface IConfirmPasscodeScreenProps {
  onSubmit: (passcode: string) => Promise<void>;
  onCancel: () => void;
  onBack: () => void;
  submitting: boolean;
  error?: string | null;
}
