import { useCallback, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigation, useRoute } from '@react-navigation/core';
import { useTranslation } from 'react-i18next';
import { SetToast } from 'urpay/redux/redux.actions';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { updateFamilyRequest, getErrorMessage } from '../../api/familyRequests';
import { FamilyRequestItem } from '../../api/familyRequests/types';
import { dateFormatter } from 'urpay/utils/dateUtil';
import AppContext from 'urpay/utils/AppContext';

const useController = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const { t } = useTranslation();
  const { params } = useRoute<any>();
  const item: FamilyRequestItem = params?.item;
  const [submitting, setSubmitting] = useState(false);

  const formatDate = useCallback((date: string, isHijri: boolean): string => {
    return dateFormatter(date, isHijri, isHijri ? "iYYYY-iMM-iDD" :  "YYYY-MM-DD");
  }, []);

  const onSubmit = useCallback(
    async (values: {
      dateOfBirthGregorian?: string;
      dateOfBirthHijri?: string;
      isHijri?: boolean;
    }) => {
      if (!item?.id) return;
     
      const isHijri = values.isHijri === true;
      const rawDate = isHijri
        ? values.dateOfBirthHijri
        : values.dateOfBirthGregorian;
      if (!rawDate) return;

      const formattedDate = formatDate(rawDate, isHijri);

      try {
        setSubmitting(true);

        const response = await updateFamilyRequest({
          familyRequestId: item.id,
          action: 'APPROVE',
          familyMemberDateOfBirth: formattedDate,
        });

        if (response.withError) {
          if (
            response.errorCode === 'E430234' ||
            response.errorCode === 'E430205'
          ) {
            dispatch(SetToast(getErrorMessage(response.errorCode), 'danger'));
            navigation.navigate(
              PrivateRoutes.FAMILY_ROUTES.FAMILY_REQUESTS_LIST,
            );
            return;
          }
          dispatch(SetToast(getErrorMessage(response.errorCode), 'danger'));
          return;
        }

        // Replace this screen with child verification so back doesn't return to the birthdate check
        const previousRoutes = navigation.getState().routes.slice(0, -1);
        navigation.reset({
          index: previousRoutes.length,
          routes: [
            ...previousRoutes,
            {
              name: PrivateRoutes.FAMILY_ROUTES.CHILD_VERIFICATION,
              params: {
                familyMemberConsumerId: response.familyMemberConsumerId,
                item,
              },
            },
          ],
        });
      } catch (e: any) {

        if (
          e?.errorCode &&
          (e.errorCode.startsWith('E6') ||
            e.errorCode === 'E700040' ||
            e.errorCode === 'E700001')
        ) {
          dispatch(
            SetToast(t('FWRevamp.RequestReject.Description'), 'danger'),
          );
          navigation.navigate(
            PrivateRoutes.FAMILY_ROUTES.FAMILY_REQUESTS_LIST,
          );
        } else {
          dispatch(SetToast(getErrorMessage(e?.errorCode, e), 'danger'));
        }
      } finally {
        setSubmitting(false);
      }
    },
    [item, dispatch, t, navigation, formatDate],
  );

  const isHijri = useMemo(() => {
    const UserDetails = AppContext.getUserDetails()
    const { nationality } = UserDetails
    return nationality === "SAU";
  }, [])

  return {
    onSubmit,
    submitting,
    item,
    isHijri
  };
};

export default useController;
