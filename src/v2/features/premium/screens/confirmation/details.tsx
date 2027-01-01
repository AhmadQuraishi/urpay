import React, {useMemo} from 'react';

import {Util} from 'src/util';
import type {PremiumValidateResType} from 'src/features/premium/api/premium.types';
import languageUtil from 'src/util/languageUtil';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import {RouteProp, useRoute} from '@react-navigation/native';
import {
  PremiumNavigationProp,
  PremiumStackParamList,
} from 'src/v2/features/premium/routes/types';
import Disclaimer from 'src/v2/components/molecules/disclaimer';
import {IKeyValViewProps} from 'src/v2/components/molecules/KeyValCellView';
import {useNavigation} from '@react-navigation/core';
import {View} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};

const Details: React.FC<Props> = () => {
  const {AppStylesV2} = useTheme();
  const navigation = useNavigation<PremiumNavigationProp>();
  const route =
    useRoute<RouteProp<PremiumStackParamList, 'PremiumConfirmation'>>();

  const {info, plan} = route.params || {};

  const {
    descriptionAr,
    descriptionEn,
    durationInMonth,
    originalPriceWithVatAmount,
    originalPriceAmount,
  } = plan || {};

  const {
    newSignatureCardFlag,
    discountedPriceAmount,
    discountedPriceWithVatAmount,
  } = (info || {}) as PremiumValidateResType;

  const description = languageUtil.GetVariableTranslation({
    en: descriptionEn,
    ar: descriptionAr,
  });

  const {total, vat, discount} = useMemo(() => {
    let discountAmount;
    let totalAmount = originalPriceWithVatAmount;
    if (discountedPriceWithVatAmount) {
      totalAmount = discountedPriceWithVatAmount;
      discountAmount =
        Number(originalPriceWithVatAmount) -
        Number(discountedPriceWithVatAmount);
    }
    return {
      discount: discountAmount,
      total: Util.Functions.MoneyFormat(totalAmount),
      vat: Util.Functions.MoneyFormat(
        Number(originalPriceWithVatAmount) - Number(originalPriceAmount)
      ),
    };
  }, [
    discountedPriceWithVatAmount,
    originalPriceAmount,
    originalPriceWithVatAmount,
  ]);

  const amountDetails = useMemo(() => {
    const data: IKeyValViewProps[] = [
      {
        id: '1',
        title: {key: 'neopC&P.ConfPr.Label1'},
        amount: String(Util.Functions.MoneyFormat(originalPriceAmount)),
      },
    ];
    if (discount) {
      data.push({
        id: '11',
        title: {key: 'neopC&P.ConfPr.Label2'},
        amountColor: AppStylesV2.content_positive,
        amount: String(Util.Functions.MoneyFormat(discount)),
      });
    }
    data.push(
      {
        id: '2',
        title: {key: 'neopC&P.ConfPr.Label3'},
        amount: vat,
      },
      {
        id: '3',
        title: {key: 'neopC&P.ConfPr.Label4'},
        amount: total,
      }
    );
    return data;
  }, [AppStylesV2, discount, originalPriceAmount, total, vat]);

  const fields = useMemo(() => {
    return [
      {
        id: '1',
        title: {key: 'neopC&P.ConfPr.Label5'},
        subtitle: {key: 'neoC&P.PremiumE.Label'},
      },
      {
        id: '2',
        title: {key: 'neopC&P.ConfPr.Label6'},
        button: {
          id: '0',
          label: description,
          iconName: 'EditPenII',
          iconSize: 16,
          onPress: navigation.goBack,
        },
      },
    ] as IKeyValViewProps[];
  }, [description, navigation]);

  return (
    <View
      style={{
        rowGap: AppStylesV2.page_padding,
      }}>
      {!newSignatureCardFlag && !!discountedPriceWithVatAmount && (
        <Disclaimer message={'neopRemitt.Fees&Vat.Hint4'} type={'success'} />
      )}
      <CardDetails
        cellType={CellType.KEY_VAL_CELL_VIEW}
        data={amountDetails}
        header={{
          label: {key: 'neoC&P.PremConf.Section1'},
        }}
      />
      <CardDetails
        cellType={CellType.KEY_VAL_CELL_VIEW}
        data={fields}
        header={{
          label: {key: 'neoC&P.PremConf.Section2'},
        }}
      />
    </View>
  );
};

export default Details;
