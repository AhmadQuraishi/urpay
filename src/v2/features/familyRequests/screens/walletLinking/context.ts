import {createFlowContext} from 'src/v2/components/templates/screens/screenWithMultiSteps';
import {FamilyRequestDetail} from '../../api/types';
import {FamilyRequestKYC} from '../../types/kyc';

export const WalletLinkingScreens = {
  VERIFY_CHILD: 'WalletLinkingVerifyChild',
  CHILD_KYC: 'WalletLinkingChildKyc',
} as const;

export type WalletLinkingScreen =
  (typeof WalletLinkingScreens)[keyof typeof WalletLinkingScreens];

export type WalletLinkingSharedState = {
  requestDetail: FamilyRequestDetail | null;
  familyMemberConsumerId: string;
  setFamilyMemberConsumerId: (id: string) => void;
  onRefreshRequest?: (value: boolean, tabChanged?: boolean) => void;
  selectedTabIndex?: number;
  submitting: boolean;
  onUpdateFamilyMemberKYC: (values: FamilyRequestKYC) => Promise<void>;
  navigateToDashboard: (tabChanged: boolean) => void;
  prevStep: () => void;
};

export const WalletLinkingFlowContext = createFlowContext<
  typeof WalletLinkingScreens,
  WalletLinkingSharedState
>();
