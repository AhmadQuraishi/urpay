import {sortBy} from 'lodash';

import SadadUtils from 'src/v2/features/sadad/util';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import type {
  SadadMOIFieldType,
  SadadMOIFieldValueType,
} from 'src/v2/features/sadadMOI/api/moi.types';

import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import {Util} from 'src/util';
import languageUtil from 'src/util/languageUtil';

import {
  MOI_BILLERS,
  MOI_FIELD_TYPES,
  MOI_MODES,
  MOI_SERVICES,
  NUMBER_TO_WORD,
} from './constants';
import {RootReducer} from '../../../../../App';
import type {DDLPossibleT, MOIFormValuesT, MOIModeT} from './types';

class Utils {
  #ValuesDictionary: {[key: string]: SadadMOIFieldValueType} = {};

  SetValuesDictionary = (values: {[key: string]: SadadMOIFieldValueType}) => {
    this.#ValuesDictionary = values;
  };

  GetDynamicFieldValue = ({
    field,
    value,
  }: {
    field: SadadMOIFieldType;
    value: SadadMOIFieldValueType;
  }): string => {
    if (typeof value !== 'string') {
      return value?.valueCode;
    }
    if (
      [MOI_FIELD_TYPES.DATE_HIJRI, MOI_FIELD_TYPES.DATE].includes(
        field.fieldInputType
      )
    ) {
      return (value as string)?.replace?.(/\//g, '');
    }
    return value;
  };

  GetDynamicFieldsParams = ({
    values = {},
    fields = [],
  }: {
    values: {[key: string]: SadadMOIFieldValueType};
    fields: Array<SadadMOIFieldType>;
  }): Object => {
    let index = 0;
    return Object.entries(values)?.reduce((acc, curr) => {
      let [fieldId, value] = curr || [];
      const found = fields.find((field) => field.fieldId === fieldId);
      if (found) {
        const fieldValue = this.GetDynamicFieldValue({field: found, value});
        const indexWord = NUMBER_TO_WORD[String(++index)];
        return {
          ...acc,
          [`${indexWord}ServiceAttributeKey`]: found?.fieldNameEn,
          [`${indexWord}ServiceAttributeValue`]: fieldValue,
        };
      }
      return acc;
    }, {});
  };

  GetFieldOptions = (optionsIds: Array<string> = []): any => {
    return optionsIds.map((item) => {
      const info: SadadMOIFieldValueType = this.#ValuesDictionary[item] || {};
      const label = languageUtil.GetVariableTranslation({
        en: info.valueEn,
        ar: info.valueAr,
      });
      return {
        value: {...info, label},
        label,
      };
    });
  };

  GetFilteredDDL = ({
    mode,
    list,
  }: {
    mode: MOIModeT;
    list: DDLPossibleT;
  }): DDLPossibleT => {
    if (mode === MOI_MODES.PAYMENT) {
      return list;
    }
    return list.filter((item) => item?.isRefundable);
  };

  GetAutoFillFieldId = (fields: Array<SadadMOIFieldType>): string => {
    const {poiNumber: IDNumber} = RootReducer.getState()?.UserDetails || {};
    const IDType = Util.Functions.GetIDType(IDNumber);
    for (let field of fields) {
      const {fieldId, isAutoFill, autoFillIdType} = field || {};
      if (
        isAutoFill &&
        (autoFillIdType === 'ALL' || autoFillIdType === IDType)
      ) {
        return fieldId;
      }
    }
    return '';
  };

  GetMOIFee = async ({
    formValues,
    fields,
    mode,
    screenParams,
    shouldHandleList = true,
  }: {
    formValues: MOIFormValuesT;
    fields: Array<SadadMOIFieldType>;
    mode: MOIModeT;
    screenParams?: Object;
    shouldHandleList?: boolean;
  }): Promise<boolean> => {
    const params: Record<string, any> = {
      fields,
      formValues,
      mode,
      ...(screenParams || {}),
    };
    try {
      if (mode === MOI_MODES.REFUND) {
        Util.Functions.navigation.navigate(
          PrivateRoutes.SADAD_MOI.CONFIRMATION,
          params
        );
        return true;
      }
      const {UserDetails, UserWallets} = RootReducer.getState() || {};
      const {poiNumber: userPOINumber} = UserDetails || {};
      const {category, service} = formValues || {};
      const dynamicFieldsParams = MOIUtils.GetDynamicFieldsParams({
        values: formValues,
        fields,
        mode,
      });
      const response = await API.API_Calls.MOIv2.GetSadadMOIFees(
        {
          IDType: SadadUtils.GetIDType(userPOINumber),
          IDNumber: userPOINumber,
          billerID: category?.billerId,
          serviceID: service?.serviceId,
          walletNumber: UserWallets[0]?.id,
          ...dynamicFieldsParams,
        },
        false
      );
      if (response.withError) {
        throw response;
      }
      params.feeDetails = response.body || {};
      //if-block; CR implemented to display Traffic Violations list.
      if (
        shouldHandleList &&
        mode === MOI_MODES.PAYMENT &&
        response.body?.paymentsList?.length &&
        formValues.category?.billerId === MOI_BILLERS.TRAFFIC_VIOLATION &&
        formValues.service?.serviceId === MOI_SERVICES.VIOLATOR_ID
      ) {
        Util.Functions.navigation.navigate(
          PrivateRoutes.SADAD_MOI.VIOLATIONS,
          params
        );
      } else {
        Util.Functions.navigation.navigate(
          PrivateRoutes.SADAD_MOI.CONFIRMATION,
          params
        );
      }
      return true;
    } catch (e: any) {
      console.error({GetMOIFeeError: e, message: e?.message});
      RootReducer.dispatch(
        SetToast(API.getErrorMessage(e.errorCode, e), 'danger')
      );
      return false;
    }
  };

  onGetServiceFields = async (
    serviceId: string,
    mode: MOIModeT
  ): Promise<{fields: SadadMOIFieldType[]} | null> => {
    try {
      const response =
        await API.API_Calls.MOIv2.GetSadadMOIBillersControllerService({
          mode,
          serviceId,
        });
      if (response.withError) {
        throw response;
      }
      let {fields: listOfFields = [], values = {}} =
        response.body?.services?.[0] || {};
      this.SetValuesDictionary(values);
      return {
        fields: sortBy(Object.values(listOfFields), ['fieldSequence']),
      };
    } catch (e: any) {
      console.error({onGetFieldsError: e, message: e?.message});
      RootReducer.dispatch(
        SetToast(API.getErrorMessage(e.errorCode, e), 'danger')
      );
      return null;
    }
  };
}

const MOIUtils: any = new Utils();

export default MOIUtils;
