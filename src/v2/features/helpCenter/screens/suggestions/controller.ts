import { useState, useCallback, useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import API from 'src/api';
import { FormConfig } from 'src/v2/components/organisms/formBuilder/types';
import { HELP_CENTER_ROUTES } from '../../routes/constants';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { FIELD_TYPES, VALIDATION_TYPES } from 'src/v2/components/organisms/formBuilder/constants';
import remoteConfig from 'urpay/utils/remoteConfig';
import { t } from 'i18next';
import { descriptionLengthLimit } from '../../util/constants';

const useController = () => {
    const navigation = useNavigation<any>();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);


    const suggestionClassificationCode = useMemo(() => {
        return remoteConfig.getGeneralConfig().helpAndSupport.suggestionClassificationCode;
    }, []);

    const formConfig: FormConfig = {
        id: 'suggestions-form',

        sections: [
            {
                name: 'suggestions',
                order: 1,
                fields: [
                    {
                        name: 'title',
                        type: FIELD_TYPES.TEXT,

                        placeholder: t('neopHelp&Support.Suggest.Placeholder1'),
                        validation: [
                            {
                                type: VALIDATION_TYPES.REQUIRED,
                                message: { key: 'validation.required' },
                            },
                            {
                                type: VALIDATION_TYPES.MIN_LENGTH,
                                value: 3,
                                message: { key: 'validation.minLength' },
                            },
                        ],
                    },
                    {
                        name: 'description',
                        type: FIELD_TYPES.TEXTAREA,
                        placeholder: t('neopHelp&Support.Suggest.Placeholder2'),
                        numberOfLines: 5,
                        minHeight: 120,
                        maxLength: descriptionLengthLimit(),
                        validation: [
                            {
                                type: VALIDATION_TYPES.REQUIRED,
                                message: { key: 'validation.required' },
                            }
                        ],
                    },
                ],
            },
        ],
    };

    const handleSubmit = useCallback(async (values: { title: string; description: string }) => {
        setLoading(true);
        try {
            const attributes = [
                { key: 'suggestionTitle', value: { text: values.title } },
                { key: 'suggestionDescription', value: { text: values.description } },
            ];

            const response = await API.API_Calls.HelpCenterAndSupport.createCase({
                classificationCode: suggestionClassificationCode,
                caseDescription: values.description,
                attributes: attributes,
            });

            if (response.withError) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            } else {
                navigation.navigate(PrivateRoutes.HELP_CENTER, {
                    screen: HELP_CENTER_ROUTES.suggestionsSuccess,
                });
            }
        } catch (error: any) {
            dispatch(SetToast(API.getErrorMessage(error?.errorCode), 'danger'));
        } finally {
            setLoading(false);
        }
    }, [dispatch, navigation, suggestionClassificationCode]);

    return {
        formConfig,
        loading,
        handleSubmit,
    };
};

export default useController;
