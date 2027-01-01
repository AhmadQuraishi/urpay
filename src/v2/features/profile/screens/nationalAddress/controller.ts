import { useCallback, useEffect, useMemo, useState } from "react";
import API from "urpay/api";
import { useDispatch, useSelector } from "react-redux";
import { Util } from "urpay/utils/index";
import { getUserAddress, getUserConsumerId } from "urpay/redux/redux.selectors";
import { useNavigation } from "@react-navigation/core";
import { t } from "i18next";
import _ from "lodash";
import i18n from "src/i18next/i18n";
import { FormConfig } from "src/v2/components/organisms/formBuilder/types";
import { SetToast } from "urpay/redux/redux.actions/setToast";

const useController = (close?: () => void, onSubmit?: (values: any) => void) => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const userConsumerId = useSelector(getUserConsumerId);
    const navigation = useNavigation();
    const [cityList, setCityList] = useState<any>([]);
    const address = useSelector(getUserAddress);

    useEffect(() => {
        getCities();
    }, []);

    const onSubmitData = useCallback(async (values: any) => {
        try {
            const city = _.find(cityList, { value: values.city });
            // consumerId: string,
            // additionalNumber: string,
            // buildingNumber: string,
            // buildingType?: string,
            // city: string,
            // country: string,
            // district: string,
            // locationX?: number,
            // locationY?: number,
            // postalCode: number,
            // region?: string,
            // shortAddress?: string,
            // streetName: string,
            // unitNumber: string,
            const response = await API.API_Calls.ConsumerMng.AddressUpdate({
                consumerId: userConsumerId,
                city: city?.value,
                region:city?.value,
                unitNumber: values.unitNO,
                streetName: values.streetName,
                postalCode: values.postalCode,
                country: 'SAU',
                district: values.district,
                buildingNumber: values.buildingNo,
                additionalNumber: values.additionalNumber,
            } as any);
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                return;
            }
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
            setLoading(false);
        } catch (e: any) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode).message, 'danger'));
            console.error(e);
            setLoading(false);
        } finally {
            setLoading(false);
        }
    }, [dispatch, userConsumerId, onSubmit, close, cityList]);

    const getCities = useCallback(async () => {
        await API.API_Calls.General.getLOVs({ listID: '011', _limit: -1 })
            .then((response) => {
                const cities = response.map((city) => {
                    return {
                        label: i18n.language === 'ar' ? city.name_ar : city.name_en,
                        value: city.val4,
                    };
                });
                setCityList(cities);

            })
            .catch(() => {
                dispatch(SetToast(t('profile.messages.13'), 'danger'));
            });
    }, []);

    const formConfig: FormConfig = useMemo(() => {
        return {
            id: 'nationalityForm',
            initialValues: {
                buildingNo: address?.buildingNumber || '',
                unitNO: address?.unitNumber || '',
                additionalNumber: address?.additionalNumber || '',
                streetName: address?.streetName || '',
                district: address?.district || '',
                city: address?.city || '',
                postalCode: address?.postalCode || '',
            },
            sections: [
                {
                    name: 'nationality',
                    order: 0,
                    fields: [
                        {
                            order: 0,
                            name: 'buildingNo',
                            label: { key: 'neopProfile.Address.Placeholder6' },
                            placeholder: t('neopProfile.Address.Placeholder6'),
                            type: 'text',
                            required: true,
                        },
                        {
                            order: 1,
                            name: 'unitNO',
                            label: { key: 'neopProfile.Address.Placeholder5' },
                            placeholder: t('neopProfile.Address.Placeholder5'),
                            type: 'text',
                            required: true,
                        },
                        {
                            order: 2,
                            name: 'additionalNumber',
                            label: { key: 'neopProfile.Address.Placeholder2' },
                            placeholder: t('neopProfile.Address.Placeholder2'),
                            type: 'number',
                            required: true,
                        },
                        {
                            order: 3,
                            name: 'streetName',
                            label: { key: 'neopProfile.Address.Placeholder7' },
                            placeholder: t('neopProfile.Address.Placeholder7'),
                            type: 'text',
                            required: true,
                        }, {
                            order: 4,
                            name: 'district',
                            label: { key: 'neopProfile.Address.Placeholder4' },
                            placeholder: t('neopProfile.Address.Placeholder4'),
                            type: 'text',
                            required: true,
                        },
                        {
                            order: 5,
                            name: 'city',
                            label: { key: 'neopProfile.Address.Placeholder3' },
                            placeholder: t('neopProfile.Address.Placeholder3'),
                            type: 'select',
                            required: true,
                            options: cityList,
                        }, {
                            order: 6,
                            name: 'postalCode',
                            label: { key: 'neopProfile.Address.Placeholder1' },
                            placeholder: t('neopProfile.Address.Placeholder1'),
                            type: 'number',
                            required: true,
                        }
                    ],
                },
            ],

        }
    }, [cityList, address]);
    return {
        formConfig,
        loading,
        onSubmitData,
    }
}

export default useController;