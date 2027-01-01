import { useCallback, useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/core';
import { t } from 'i18next';
import _ from 'lodash';
import i18n from 'src/i18next/i18n';
import API from 'urpay/api';
import { Util } from 'src/util';
import { getUserAddress, getUserConsumerId } from 'urpay/redux/redux.selectors';
import { SetToast } from 'urpay/redux/redux.actions/setToast';
import { FormConfig } from 'src/v2/components/organisms/formBuilder/types';
import { ADDRESS_FIELD_VALIDATION, AddressField } from './constants.ts';
import { analytics } from 'src/analytics';

// ============================================================================
// Types
// ============================================================================

interface CityListItem {
  label: string;
  value: string;
}

const useController = (
  close?: () => void,
  onSubmit?: (values: any) => void,
  omittedFields?: AddressField[],
  onClickSubmit?: any
) => {
  const dispatch = useDispatch();
  const userConsumerId = useSelector(getUserConsumerId);
  const navigation = useNavigation();
  const address = useSelector(getUserAddress);
  const [cityList, setCityList] = useState<CityListItem[]>([]);

  useEffect(() => {
    getCities();
  }, []);

  const getCities = useCallback(async () => {
    try {
      const response = await API.API_Calls.General.getLOVs({
        listID: '011',
        _limit: -1,
      });
      const cities: CityListItem[] = response.map((city: any) => ({
        label: i18n.language === 'ar' ? city.name_ar : city.name_en,
        value: city.val4,
      }));
      setCityList(cities);
    } catch {
      dispatch(SetToast(t('profile.messages.13'), 'danger'));
    }
  }, [dispatch]);

  const onSubmitData = useCallback(
    async (values: any) => {
      try {
        if (typeof onClickSubmit === 'function') {
          await onClickSubmit(values);
          return;
        }
        const city = _.find(cityList, { value: values.city });

        const response = await API.API_Calls.ConsumerMng.AddressUpdate({
          consumerId: userConsumerId,
          city: city?.value,
          unitNumber: values.unitNO || undefined,
          streetName: values.streetName || undefined,
          postalCode: values.postalCode || undefined,
          country: 'SAU',
          district: values.district || undefined,
          buildingNumber: values.buildingNo || undefined,
          additionalNumber: values.additionalNo || undefined,
        } as any);

        if (response.withError === true) {
          analytics.logScreenView('NationalAddress.UpdateFailure');
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }
        analytics.logScreenView('NationalAddress.UpdateSuccess');

        await Util.SharedProcess.GetConsumerDetails(userConsumerId);
        dispatch(SetToast(t('profile.messages.10'), 'success'));

        if (typeof onSubmit === 'function') {
          onSubmit({
            additionalNo: values.additionalNo || undefined,
            buildingNo: values.buildingNo,
            city: city,
            district: values.district,
            isDefault: values.isDefault === 'true',
            postalCode: values.postalCode,
            streetName: values.streetName,
            unitNO: values.unitNO,
          });
          close?.();
        } else {
          navigation.goBack();
        }
      } catch (e: any) {
        analytics.logScreenView('NationalAddress.UpdateFailure');
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
        console.error(e);
      }
    },
    [dispatch, userConsumerId, onSubmit, close, cityList, navigation]
  );

  const formConfig: FormConfig = useMemo(() => {
    let fields = [
      {
        order: 0,
        name: AddressField.BuildingNo,
        placeholder: { key: 'neopProfile.Address.Placeholder6' },
        type: 'text',
        required: true,
        keyboardType: 'phone-pad',
        validation: ADDRESS_FIELD_VALIDATION[AddressField.BuildingNo],
      },
      {
        order: 1,
        name: AddressField.UnitNo,
        placeholder: { key: 'neopProfile.Address.Placeholder5' },
        type: 'text',
        required: true,
        keyboardType: 'phone-pad',
        validation: ADDRESS_FIELD_VALIDATION[AddressField.UnitNo],
      },
      {
        order: 2,
        name: AddressField.AdditionalNo,
        placeholder: { key: 'neopProfile.Address.Placeholder2' },
        type: 'text',
        required: true,
        keyboardType: 'phone-pad',
        validation: ADDRESS_FIELD_VALIDATION[AddressField.AdditionalNo],
      },
      {
        order: 3,
        name: AddressField.StreetName,
        placeholder: { key: 'neopProfile.Address.Placeholder7' },
        type: 'text',
        required: true,
        validation: ADDRESS_FIELD_VALIDATION[AddressField.StreetName],
      },
      {
        order: 4,
        name: AddressField.District,
        placeholder: { key: 'neopProfile.Address.Placeholder4' },
        type: 'text',
        required: true,
        validation: ADDRESS_FIELD_VALIDATION[AddressField.District],
      },
      {
        order: 5,
        name: AddressField.City,
        label: { key: 'neopProfile.Address.Placeholder3' },
        type: 'select',
        required: true,
        options: cityList,
        searchable: true,
        searchPlaceholderKey: 'NationalAddress.SearchPlaceHolder',
      },
      {
        order: 6,
        name: AddressField.PostalCode,
        placeholder: { key: 'neopProfile.Address.Placeholder1' },
        type: 'text',
        required: true,
        keyboardType: 'phone-pad',
        validation: ADDRESS_FIELD_VALIDATION[AddressField.PostalCode],
      },
    ];

    if (omittedFields) {
      fields = fields.filter((field) => !omittedFields?.includes(field.name));
    }

    return {
      id: 'manualAddressForm',
      initialValues: {
        [AddressField.BuildingNo]: address?.buildingNumber || '',
        [AddressField.UnitNo]: address?.unitNumber || '',
        [AddressField.AdditionalNo]: address?.additionalNumber || '',
        [AddressField.StreetName]: address?.streetName || '',
        [AddressField.District]: address?.district || '',
        [AddressField.City]: address?.city || '',
        [AddressField.PostalCode]: address?.postalCode || '',
      },
      sections: [
        {
          name: 'address',
          order: 0,
          fields,
        },
      ],
    };
  }, [cityList, address]);

  return {
    formConfig,
    onSubmitData,
  };
};

export default useController;
