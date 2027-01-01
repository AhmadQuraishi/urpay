import {RootReducer} from '../../../../../App';
import {PrivateRoutes, PublicRoutes} from 'src/v2/routes/RoutesList';
import {nafathPurpose, nafathSource} from '../constants';
import {ClearLoginProcessDataAction} from 'src/redux/redux.actions/LoginProcess/loginProcess.actions';
import {MultiStepFlowContextType} from 'src/v2/components/templates/screens/screenWithMultiSteps';
import {VerificationScreenNames, IVerificationStates} from '../types';

export const handleNafathCancelAction = (
  purpose: string | void,
  source: string | void | null,
  isNafathNeeded: boolean,
  multiStepContext: MultiStepFlowContextType<
    VerificationScreenNames,
    IVerificationStates
  >,
  navigation: any
) => {
  if (purpose === nafathPurpose.UPDATE_PHONE_NUMBER) {
    if (source === nafathSource.PRE_LOGIN) {
      RootReducer.dispatch(ClearLoginProcessDataAction());
      navigation.navigate(PublicRoutes.AUTHENTICATION.LOGIN as never);
    } else if (source === nafathSource.AFTER_LOGIN) {
      navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD as never);
    }
  } else {
    if (isNafathNeeded) {
      navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD as never);
    } else {
      multiStepContext?.goToScreen(VerificationScreenNames.MAIN_VERIFICATION);
    }
  }
};
