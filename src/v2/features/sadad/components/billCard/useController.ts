import {useMemo} from 'react';
import {useNavigation} from '@react-navigation/core';

import {IKeyValViewProps} from 'src/v2/components/molecules/KeyValCellView';
import {SadadNavigationProp} from 'src/v2/features/sadad/routes/types';
import SadadUtils, {
  BILL_TYPES,
  PAYMENT_TYPES,
} from 'src/v2/features/sadad/util';
import type {
  SadadBillerType,
  SadadSavedBillType,
} from 'src/v2/features/sadad/api/types';

import languageUtil from 'src/util/languageUtil';

export type ControllerProps = {
  bill: SadadSavedBillType;
  withEdit?: boolean;
  withName?: boolean;
};

export const useSadadBillCardController = (props: ControllerProps) => {
  const navigation = useNavigation<SadadNavigationProp>();

  const {bill, withEdit, withName = true} = props;
  const {
    alias,
    dueDate,
    billNumber,
    billingAccount,
    billerId,
    billerNameEn,
    billerNameAr,
    typeOfPayment = PAYMENT_TYPES.POSTPAID,
  } = bill || {};

  const {billerName, serviceTypeAr, serviceTypeEn} = useMemo(() => {
    return (SadadUtils.FindProvider(billerId) || {}) as SadadBillerType;
  }, [billerId]);

  const data: IKeyValViewProps[] = useMemo(() => {
    const fields: IKeyValViewProps[] = [
      {
        id: '1',
        title: {key: 'neoC&P.AAmCC.Label3'},
        subtitle: languageUtil.GetVariableTranslation({
          ar: serviceTypeAr,
          en: serviceTypeEn,
        }),
      },
      {
        id: '2',
        title: {key: 'neoC&P.AAmCC.Label4'},
        subtitle: `${
          languageUtil.GetVariableTranslation({
            en: billerNameEn,
            ar: billerNameAr,
          }) || billerName
        } ${billerId}`,
      },
      {
        id: '3',
        title: {key: 'neoC&P.AAmCC.Label5'},
        subtitle: {key: `${BILL_TYPES[typeOfPayment]}.Type`},
      },
    ];
    const {formatted} = SadadUtils.GetDueDate(dueDate, 'DD/MM/YYYY');
    if (formatted) {
      fields.push({
        id: '4',
        title: {key: 'neoC&P.AAmCC.Label8'},
        subtitle: formatted,
      });
    }
    const numberRow: IKeyValViewProps = {
      id: '5',
      title: {key: 'neoC&P.AAmCC.Label6'},
    };

    if (withEdit) {
      numberRow.button = {
        id: '0',
        label: billNumber || billingAccount,
        iconName: 'EditPenII',
        iconSize: 16,
        onPress: navigation.goBack,
      };
    } else {
      numberRow.subtitle = billNumber || billingAccount;
    }
    fields.push(numberRow);
    if (alias && withName) {
      const row: IKeyValViewProps = {
        id: '5',
        title: {key: 'neoC&P.AAmCC.Label7'},
      };
      if (withEdit) {
        row.button = {
          id: '0',
          label: alias,
          iconName: 'EditPenII',
          iconSize: 16,
          onPress: navigation.goBack,
        };
      } else {
        row.subtitle = alias;
      }
      fields.push(row);
    }
    return fields;
  }, [
    serviceTypeAr,
    serviceTypeEn,
    billerName,
    billerId,
    typeOfPayment,
    dueDate,
    billNumber,
    billingAccount,
    alias,
    withEdit,
    navigation,
  ]);

  return {data};
};
