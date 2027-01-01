import {PrivateRoutes, PublicRoutes} from 'src/v2/routes/RoutesList';
import {ClearLoginProcessDataAction} from 'src/redux/redux.actions';
import {nafathPurpose, nafathSource} from 'src/v2/features/verification';

export const handleNafathCancelAction = (
  purpose: string,
  source: string | null,
  userDetails: any,
  multiStepContext: any,
  navigation: any,
  dispatch: any
) => {
  if (purpose === nafathPurpose.UPDATE_PHONE_NUMBER) {
    if (source === nafathSource.PRE_LOGIN) {
      dispatch(ClearLoginProcessDataAction());
      navigation.navigate(PublicRoutes.AUTHENTICATION.LOGIN);
    } else if (source === nafathSource.AFTER_LOGIN) {
      navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
    }
  } else
    userDetails?.isNafathNeeded
      ? navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD)
      : multiStepContext.setActiveVerificationStep(0);
};
