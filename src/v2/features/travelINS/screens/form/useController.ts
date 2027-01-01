import { useNavigation } from '@react-navigation/native';
import { useCallback, useMemo } from 'react';
import {
  TravelINSFormValues,
  TravelINSNavProp,
} from 'src/v2/features/travelINS/routes/types';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { useTravelINSFlow } from 'src/v2/features/travelINS/routes/context';
import { getValidationSchema } from 'src/v2/features/travelINS/screens/form/validation.ts';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import {
  getUserDateOfBirth,
  getUserDetails,
  getUserEmail,
  getUserGender,
  getUserMobile,
  getUserNationality,
  getUserPoiNumber,
} from 'src/redux/redux.selectors';
import moment from 'moment/moment';
import { dateFormatter } from 'src/util/dateUtil.ts';

export const useTravelINSFromController = () => {
  const navigation = useNavigation<TravelINSNavProp>();
  const { setFormValues } = useTravelINSFlow();
  const userDOB = useSelector(getUserDateOfBirth);

  const { formValues } = useTravelINSFlow();

  const userMobile = useSelector(getUserMobile);
  const userPOINumber = useSelector(getUserPoiNumber);
  const userEmail = useSelector(getUserEmail);
  const userGender = useSelector(getUserGender);
  const userNationality = useSelector(getUserNationality);
  const userDetails = useSelector(getUserDetails);

  const { t } = useTranslation();

  const statusOptions = useMemo(() => {
    return [
      {
        label: { key: 'neopC&P.MaritStat.Option1' },
        value: 'Single',
      },
      {
        label: { key: 'neopC&P.MaritStat.Option2' },
        value: 'Married',
      },
      {
        label: { key: 'neopC&P.MaritStat.Option3' },
        value: 'Divorced',
      },
      {
        label: { key: 'neopC&P.MaritStat.Option6' },
        value: 'Separated',
      },
      {
        label: { key: 'neopC&P.MaritStat.Option4' },
        value: 'Widowed',
      },
      {
        label: { key: 'neopC&P.MaritStat.Option5' },
        value: 'Others',
      },
    ];
  }, []);

  const validationSchema = useMemo(() => getValidationSchema(t), [t]);

  const initialValues = useMemo(() => {
    const dob = userDOB ? moment(userDOB, 'YYYY-MM-DD').toDate() : undefined;

    return (
      formValues ?? {
        idExpiry: dateFormatter(
          userDetails?.poiExpiryDate,
          false,
          'YYYY-MM-DD'
        ),
        poi: String(userPOINumber ?? ''),
        dob,
        mobile: String(userMobile ?? '')?.replace('+966', '0'),
        name: '',
        arabicName: '',
        age: userDOB ? moment().diff(moment(userDOB), 'years') : 0,
        maritalStatus: '',
        passport: '',
        email: userEmail || '',
        gender: userGender || '',
        nationality: userNationality || '',
      }
    );
  }, [
    formValues,
    userDetails?.poiExpiryDate,
    userPOINumber,
    userDOB,
    userMobile,
    userEmail,
    userGender,
    userNationality,
  ]);

  const onSubmit = useCallback(
    async (values: TravelINSFormValues) => {
      setFormValues(values);
      navigation.navigate(PrivateRoutes.TRAVEL_INS.DURATION);
    },
    [navigation, setFormValues]
  );

  return {
    initialValues,
    validationSchema,
    onSubmit,
    statusOptions,
  };
};
