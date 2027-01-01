import {useMemo} from 'react';
import {useNavigation} from '@react-navigation/core';
import {RouteProp, useRoute} from '@react-navigation/native';
import moment from 'moment';

import {IKeyValViewProps} from 'src/v2/components/molecules/KeyValCellView';
import {
  MOINavigationProp,
  MOIStackParamList,
} from 'src/v2/features/sadadMOI/routes/types';
import {MOI_MODES, MOI_SERVICES} from 'src/v2/features/sadadMOI/util';
import type {SadadMOIFieldValueType} from 'src/v2/features/sadadMOI/api/moi.types';

import languageUtil from 'src/util/languageUtil';

export const useMOIConfirmDetailsController = () => {

  const navigation = useNavigation<MOINavigationProp>();
  const route =
    useRoute<RouteProp<MOIStackParamList, 'SadadMOIConfirmation'>>();

  const {formValues, fields, mode, feeDetails} = route.params;

  const isViolationsList =
    formValues?.service.serviceId === MOI_SERVICES.VIOLATOR_ID;

  const data: IKeyValViewProps[] = useMemo(() => {
    const data1: IKeyValViewProps[] = [
      {
        id: '1',
        title: {key: 'neoC&P.GVSComf.Label1'},
        subtitle: {
          key:
            mode === MOI_MODES.PAYMENT
              ? 'neoC&P.GVSMain.Option1'
              : 'neoC&P.GVSMain.Option2',
        },
      },
      {
        id: '2',
        title: {key: 'neoC&P.GVSComf.Label2'},
        subtitle: languageUtil.GetVariableTranslation({
          ar: formValues?.category?.billerNameAr,
          en: formValues?.category?.billerNameEn,
        }),
      },
      {
        id: '3',
        title: {key: 'neoC&P.GVSComf.Label3'},
        subtitle: languageUtil.GetVariableTranslation({
          ar: formValues?.service?.serviceNameAr,
          en: formValues?.service?.serviceNameEn,
        }),
      },
    ];
    const dynamicFieldsData = fields?.reduce((acc: any, field) => {
      const value = formValues?.[field?.fieldId];
      let fieldValue = value;
      if (value && typeof value !== 'string') {
        const {valueEn, valueAr} = (value || {}) as SadadMOIFieldValueType;
        fieldValue = languageUtil.GetVariableTranslation({
          en: valueEn,
          ar: valueAr,
        });
      }
      const row: IKeyValViewProps = {
        id: '5',
        title: languageUtil.GetVariableTranslation({
          en: field?.fieldNameEn,
          ar: field?.fieldNameAr,
        }) as string,
      };
      if (isViolationsList) {
        row.subtitle = fieldValue as string;
      } else {
        row.button = {
          id: '0',
          label: fieldValue as string,
          iconName: 'EditPenII',
          iconSize: 16,
          onPress: navigation.goBack,
        };
      }
      acc.push(row);
      return acc;
    }, [] as IKeyValViewProps[]);
    return [
      ...data1,
      ...dynamicFieldsData,
      {
        title: {key: 'neoC&P.GVSComf.Label6'},
        subtitle: moment().format('DD/MM/YYYY'),
      },
    ];
  }, [fields, formValues, isViolationsList, mode, navigation]);

  const amountData = useMemo(() => {
    return [
      {
        title: {key: 'neoC&P.AAmCC.Label2'},
        amount: feeDetails?.TotalAmount || 0,
      },
    ];
  }, [feeDetails?.TotalAmount]);

  return {
    mode,
    data,
    amountData,
    isViolationsList,
  };
};
