import {useCallback, useMemo} from 'react';
import {formatDate} from '../../utils/utils';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {Navigation} from '../../types';
import languageUtil from 'urpay/utils/languageUtil';

const useController = ({employeeDetails, userId}) => {
  const navigation = useNavigation<Navigation>();

  const employeeDetailsMapper = useMemo(() => {
    if (!employeeDetails) {
      return [];
    }
    return [
      {
        id: 'EmpolyeeDetails-0',
        title: {key: 'neoMusaned.NonSa.Label1'},
        subtitle: employeeDetails?.laborID,
      },
      {
        id: 'EmpolyeeDetails-1',
        title: {key: 'neoMusaned.NonSa.Label2'},
        subtitle: languageUtil.translate({
          en: employeeDetails?.laborNationalityEn ?? employeeDetails?.laborNationality,
          ar: employeeDetails?.laborNationality ?? employeeDetails?.laborNationalityEn,
        }),
      },
      {
        id: 'EmpolyeeDetails-2',
        title: {key: 'neoMusaned.NonSa.Label3'},
        subtitle: languageUtil.translate({
          en: employeeDetails?.occupationNameEn ?? employeeDetails?.occupationName,
          ar: employeeDetails?.occupationName ?? employeeDetails?.occupationNameEn,
        }),
      },
      {
        id: 'EmpolyeeDetails-3',
        title: {key: 'neoMusaned.NonSa.Label4'},
        amount: employeeDetails?.payrollAmt?.toString(),
      },
      {
        id: 'EmpolyeeDetails-4',
        title: {key: 'neoMusaned.NonSa.Label8'},
        amount: employeeDetails?.amountOutstanding?.toString(),
        subtitle: employeeDetails?.amountOutstanding ? '' : '-',
      },
      {
        id: 'EmpolyeeDetails-5',
        title: {key: 'neoMusaned.NonSa.Label5'},
        subtitle: languageUtil.translate({
          en: employeeDetails?.laborStatusEn ?? employeeDetails?.laborStatus,
          ar: employeeDetails?.laborStatus ?? employeeDetails?.laborStatusEn,
        }),
      },
      {
        id: 'EmpolyeeDetails-6',
        title: {key: 'neoMusaned.NonSa.Label7'},
        subtitle: formatDate(employeeDetails?.LaborIqamaIssueDate),
      },
      {
        id: 'EmpolyeeDetails-7',
        title: {key: 'neoMusaned.NonSa.Label6'},
        subtitle: formatDate(employeeDetails?.laborIqamaExpiryDate),
      },
    ];
  }, [employeeDetails]);

  const onPayPress = useCallback(() => {
    navigation.navigate(PRV_Routes.MUSAND.PAY_EMPLOYEE_SALARY, {
      details: employeeDetails,
    });
  }, [navigation, employeeDetails]);

  const onSchedulePaymentPress = useCallback(() => {
    navigation.navigate(PRV_Routes.MUSAND.SCHEDULED_EMPLOYEE_SALARY, {
      details: employeeDetails,
    });
  }, [navigation, employeeDetails]);

  return {
    employeeDetailsMapper,
    onSchedulePaymentPress,
    onPayPress,
  };
};

export default useController;
