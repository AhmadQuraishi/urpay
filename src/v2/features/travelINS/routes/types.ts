import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import type { Dispatch, SetStateAction } from 'react';
import type { RatedProduct } from 'src/v2/features/travelINS/api/types';
import type { GenerateQuotationResType } from 'src/v2/features/travelINS/api/types';

export type TravelINSFormValues = {
  poi: string;
  dob: string;
  mobile: string;
  name: string;
  arabicName: string;
  age: string;
  maritalStatus: string;
  passport: string;
  email: string;
  gender: string;
  nationality: string;
};

export type TravelINSDuration = 'oneTrip' | 'oneYear' | 'twoYear';
export type TravelINSTraveler = 'alone' | 'family' | 'friends';

export type TravelINSTripTypeValues = {
  selectedArea: string;
  type: string;
  area: string;
};

export type TravelINSTripDurationValues = {
  selectedDuration: TravelINSDuration;
  selectedTraveler: TravelINSTraveler;
  startDate?: Date;
  endDate?: Date;
};

export type TravelINSSharedState = {
  tripType: TravelINSTripTypeValues;
  setTripType: Dispatch<SetStateAction<TravelINSTripTypeValues>>;
  formValues: TravelINSFormValues | null;
  setFormValues: Dispatch<SetStateAction<TravelINSFormValues | null>>;
  tripDuration: TravelINSTripDurationValues;
  setTripDuration: Dispatch<SetStateAction<TravelINSTripDurationValues>>;
  policyId: string | null;
  setPolicyId: Dispatch<SetStateAction<string | null>>;
  plans: RatedProduct[];
  setPlans: Dispatch<SetStateAction<RatedProduct[]>>;
  rateCode?: string;
  setRateCode: Dispatch<SetStateAction<string | undefined>>;
  quote?: GenerateQuotationResType | null;
  setQuote: Dispatch<SetStateAction<GenerateQuotationResType | null>>;
};

export type TravelINSStackParamList = {
  [PrivateRoutes.TRAVEL_INS.TRIP_TYPE]: undefined;
  [PrivateRoutes.TRAVEL_INS.FORM]: undefined;
  [PrivateRoutes.TRAVEL_INS.DURATION]: undefined;
  [PrivateRoutes.TRAVEL_INS.PLANS]: undefined;
  [PrivateRoutes.TRAVEL_INS.CONFIRMATION]: undefined;
  [PrivateRoutes.TRAVEL_INS.OTP]: undefined;
  [PrivateRoutes.TRAVEL_INS.SUCCESS]: { policyId?: string; externalPolicyId?: string };
};

export type TravelINSNavProp =
  NativeStackNavigationProp<TravelINSStackParamList>;

export type TravelINSRouteProp = RouteProp<
  TravelINSStackParamList,
  typeof PrivateRoutes.TRAVEL_INS.PLANS
>;
