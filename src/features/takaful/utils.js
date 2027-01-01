import {PrivateRoutes} from 'src/routes/RoutesList';
import {Util} from 'src/util';
import {SetToast, setTakafulVehicleImages} from 'urpay/redux/redux.actions';
import API from 'urpay/api';
import {RootReducer} from '../../../App';
import {PLAN_TYPE} from './constants';
import moment from 'moment-hijri';

export const getMinDate = () => {
  const today = new Date();
  today.setFullYear(today.getFullYear() - 18); // Subtract 18 years

  return today;
};

export const onBackPress = (
  crossPressed = false,
  setIsCrossClicked,
  modalRef
) => {
  setIsCrossClicked(crossPressed);
  modalRef?.current.open();
};

export const cancelPolicyData = async (
  data,
  isCrossClicked,
  productCode,
  route,
  isAddImageScreen = false
) => {
  try {
    const { navigation } = Util.Functions;
    const { TAKAFUL, DASHBOARD } = PrivateRoutes;

    const response = await API.API_Calls.Takaful.cancelPolicyPurchase({
      insuranceRequestId: data?.insuranceRequestId,
      policyId: data?.policyDetails?.policyId,
      policyRequestReferenceNumber: data?.PolicyRequestReferenceNumber,
      requestReferenceNumber: data?.RequestReferenceNumber,
    });

    if (response.withError === true) {
      RootReducer.dispatch(
        SetToast(API.getErrorMessage(response.errorCode), 'danger')
      );
    } else {

      if (isCrossClicked) {
        navigation.navigate(DASHBOARD.DASHBOARD);
        return;
      }

      if (isAddImageScreen) {
        navigation.goBack();
        return;
      }

      if (productCode !== PLAN_TYPE.COMPREHENSIVE) {
        navigation.navigate(TAKAFUL.PLANS_CUSTOMIZATION, {
          ...route.params,
        });
        return;
      }

      navigation.navigate(TAKAFUL.CAR_IMAGES, {
        ...route.params,
        cancelData: data,
      });
    }
  } catch (e) {
    console.log('error:', e);

    RootReducer.dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
  }
};

export const resetVehicleImages = async (): void => {

 await RootReducer.dispatch(setTakafulVehicleImages([]));
};

export const dateServerFormat = (
  date: Date | moment,
  isHijriDate = false
) => {
  let toMomentEn = moment(date).locale('en');

  return isHijriDate
    ? toMomentEn.format('iYYYY-iMM-iDD')
    : toMomentEn.format('YYYY-MM-DD');
};      
export const parseDateWithFormat = (date,format)=>{

   return moment(date,format).locale(
    'en'
  )
}         
export const dateFormatter = (date,isHijri=false)=>{

  return isHijri?
  moment(date).locale('en').format('iDD.iMM.iYYYY') 
  :
  moment(date).locale('en').format('DD.MM.YYYY') 
  
   
}         