import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useNavigation} from '@react-navigation/core';
import {RouteProp, useRoute} from '@react-navigation/native';

import {AVATAR_SIZES} from 'src/v2/components/atoms/avatar/constants';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import {CardDetailsRef} from 'src/v2/components/organisms/cardDetails';
import {
  SadadBillsStackParamList,
  SadadNavigationProp,
} from 'src/v2/features/sadad/routes/types';
import SadadUtils, {MergedBillT} from 'src/v2/features/sadad/util';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

import {useTheme} from 'src/Theme/useTheme';
import languageUtil from 'src/util/languageUtil';
import {without} from 'lodash';

export const useBulkBillsController = () => {
  const [selected, setSelected] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [bills, setBills] = useState<MergedBillT[]>([]);
  const [search, setSearch] = useState('');

  const {AppStylesV2} = useTheme();

  const detailsRef = useRef<CardDetailsRef>(null);

  const route =
    useRoute<RouteProp<SadadBillsStackParamList, 'SadadPayBulkBills'>>();
  const navigation = useNavigation<SadadNavigationProp>();

  const getBillDetails = async (bill: MergedBillT): Promise<MergedBillT> => {
    try {
      if (!SadadUtils.IsAmountValid(bill.billAmount!)) {
        return bill;
      }
      const response = await SadadUtils.GetBillDetails(bill);
      return {
        ...response,
        billEntered: String(bill.billAmount),
      };
    } catch (e) {
      return {...bill, billEntered: String(bill.billAmount)};
    }
  };

  const getBulkDetails = async () => {
    const promises = [];
    for (let bill of route.params?.bills || []) {
      promises.push(getBillDetails(bill) as never);
    }
    setLoading(true);
    const response = await Promise.all(promises);
    setLoading(false);
    setBills(response);
  };

  useEffect(() => {
    getBulkDetails();
  }, []);

  const onChange = useCallback(
    (amount: string, billId: string) => {
      const updatedBills = bills.map((bill) => {
        if (billId === bill.billId) {
          bill.billEntered = amount;
        }
        return bill;
      });
      setBills([...updatedBills]);
      let newState: string[];
      if (Number(amount) > 0) {
        newState = selected.includes(billId) ? selected : [...selected, billId];
      } else {
        newState = without(selected, billId);
      }
      detailsRef.current?.setSelected([...newState]);
    },
    [bills, selected]
  );

  const data = useMemo(() => {
    return languageUtil
      .SearchItems(
        bills,
        search!,
        {
          en: 'billerNameAr',
          ar: 'billerNameEn',
        },
        ['alias', 'billNumber', 'billingAccount'],
        false
      )
      .map((bill) => {
        const {
          billId,
          alias,
          billerNameAr,
          billerNameEn,
          billerId,
          billAmount,
          billStatusCode,
          typeOfPayment,
          billEntered,
          exactPaymentRequired,
          maxPaymentAmount,
          minPaymentAmount,
          paymentAllowedValues,
        } = bill || {};

        const errorMsg = SadadUtils.GetAmountError({
          maxPaymentAmount,
          minPaymentAmount,
          amount: billEntered,
          billAmount,
        });

        const withError = errorMsg && billEntered && selected.includes(billId);

        const item: ICellViewProps = {
          id: billId,
          item: bill,
          title: SadadUtils.GetBillName({alias, billerNameAr, billerNameEn}),
          subtitle: bill.billNumber || bill.billingAccount,
          ...SadadUtils.GetBillStatusText(
            billStatusCode,
            typeOfPayment!,
            AppStylesV2
          ),
          avatar: {
            size: AVATAR_SIZES.SMALL,
            imageName: SadadUtils.GetBillIcon(billerId),
            backgroundColor: 'transparent',
            withBorder: true,
          },
        };
        if (exactPaymentRequired) {
          item.amount = String(billEntered);
        } else {
          const amounts = paymentAllowedValues?.split(',') || [];
          item.amountInput = {
            isDecimal: true,
            type: amounts.length ? 'predefined' : 'default',
            amounts: amounts || [],
            isValid: !withError,
            textSize: 'S',
            currencySize: 'S',
            initialValue: billEntered ? String(billEntered) : undefined,
            onChangeText: (val) => onChange(val, billId),
          };
        }
        if (withError) {
          item.disclaimer = {
            label: errorMsg,
            color: AppStylesV2.content_negative,
          };
        }
        return item;
      }) as ICellViewProps[];
  }, [AppStylesV2, bills, onChange, search, selected]);

  const selectedBills = useMemo(() => {
    return bills.filter((bill) => selected.includes(bill.billId));
  }, [bills, selected]);

  let {amount: totalAmount, isBottomDisabled} = selectedBills.reduce(
    (acu, cur) => {
      const {maxPaymentAmount, minPaymentAmount, billEntered} = cur || {};
      // @ts-ignore
      return {
        amount: parseFloat(cur.billEntered || 0) + acu.amount,
        isBottomDisabled:
          acu.isBottomDisabled ||
          !SadadUtils.IsAmountValid(billEntered!) ||
          !!SadadUtils.GetAmountError({
            amount: billEntered,
            minPaymentAmount,
            maxPaymentAmount,
          }),
      };
    },
    {amount: 0, isBottomDisabled: false}
  );

  isBottomDisabled = !selectedBills.length || isBottomDisabled;

  const onSetSelected = useCallback((state) => {
    setSelected(state);
  }, []);

  const onConfirm = useCallback(() => {
    // @ts-ignore
    navigation.navigate(PrivateRoutes.SADAD.PAY_CONFIRMATION, {
      bills: selectedBills.map((bill) => {
        return {
          ...bill,
          provider: SadadUtils.FindProvider(bill.billerId),
        };
      }),
    });
  }, [navigation, selectedBills]);

   const emptyViewProps = useMemo(() => {
    return {
      iconName: 'EssentialsSearch',
      titleKey: {key: 'neopTransactions.Result.Title'},
      subTitleKey: {key: 'neopTransactions.Result.Description'},
    };
  }, []);

  return {
    loading,
    data,
    selected,
    search,
    totalAmount,
    detailsRef,
    setSearch,
    selectedBills,
    onSetSelected,
    onConfirm,
    isBottomDisabled,
    emptyViewProps
  };
};
