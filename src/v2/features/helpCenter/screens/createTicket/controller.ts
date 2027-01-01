import { useState, useCallback, useRef } from 'react';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import API from 'src/api';
import { FormConfig } from 'src/v2/components/organisms/formBuilder/types';
import { IFormBuilderRef } from 'src/v2/components/organisms/formBuilder';
import { HELP_CENTER_ROUTES } from '../../routes/constants';
import { descriptionMinLength } from 'src/features/helpCenter&Support/constants';
import { descriptionLengthLimit } from '../../util/constants';

type DynamicFormRouteParams = {
  DynamicForm: {
    classificationCode?: string;
    submitButtonLabel?: string;
    formConfig?: string;
    selectedTransaction?: any;
    selectedCardDetails?: any;
    selectedBeneficiary?: any;
    selectedProducts?: Array<{
      id: string;
      name: string;
      price: number;
      sku: string;
      voucherCode?: string;
    }>;
  };
};

const useController = () => {
  // const { t } = useTranslation();
  const navigation = useNavigation<any>();
  const route = useRoute<RouteProp<DynamicFormRouteParams, 'DynamicForm'>>();
  const dispatch = useDispatch();
  const formRef = useRef<IFormBuilderRef>(null);

  const {
    classificationCode,
    submitButtonLabel,
    selectedTransaction,
    selectedCardDetails,
    selectedProducts,
    selectedBeneficiary,
    digitalStoreOrderAttributes,
    formConfig,
  } = route.params || {};

  const [isValid, setIsValid] = useState(false);
  const localConfig: FormConfig = {
    id: 'description-only-form',
    sections: [
      {
        name: 'details',
        title: { key: 'Help&Sup.Create.Section' },
        order: 1,
        fields: [
          {
            name: 'caseDescription',
            type: 'textarea',
            label: {
              key: 'Help.Description.Label',
            },
            placeholder: {
              key: 'Help.Description.Placeholder',
            },
            numberOfLines: 5,
            minHeight: 120,
            maxLength: descriptionLengthLimit(),
            validation: [
              {
                type: 'required',
                message: {
                  key: 'validation.required',
                },
              },
              {
                type: 'minLength',
                value: descriptionMinLength(),
                message: {
                  key: 'validation.minLength',
                },
              },
            ],
          },
        ],
      },
    ],
  };

  const config: any = () => {
    var jsonConfig = localConfig;

    try {
      jsonConfig = JSON.parse(formConfig || '');
    } catch (error) {
      console.error('Error parsing formConfig JSON:', error);
    }
    return jsonConfig;
  };

  const handleSubmit = useCallback(
    async (values: any) => {
      try {
        // Separate caseDescription from other form values
        const { caseDescription, ...rest } = values;

        const otherValues = { ...rest, ...(digitalStoreOrderAttributes || {}) };

        // Build attributes from form values (excluding caseDescription)
        const attributes: any[] = Object.entries(otherValues)
          .filter(
            ([, value]) =>
              value !== undefined && value !== null && value !== ''
          )
          .map(([key, value]) => ({
            key,
            value: value instanceof Date ? value.toISOString() : String(value),
          }));

        if (selectedTransaction) {
          attributes.push({
            key: 'TransactionId',
            value: selectedTransaction.transactionReferenceId,
          });
          // attributes.push({
          //   key: 'transaction',
          //   value: JSON.stringify(selectedTransaction),
          // });
        }

        // Add selected products from params if present
        if (selectedProducts && selectedProducts.length > 0) {
          attributes.push({
            key: 'selectedProducts',
            value: JSON.stringify(selectedProducts),
          });
          attributes.push({
            key: 'productCount',
            value: String(selectedProducts.length),
          });
        }

        // Add card ID from params if present
        if (selectedCardDetails?.responseCardIdentifier?.vPan) {
          attributes.push({
            key: 'CardId',
            value: selectedCardDetails.responseCardIdentifier.vPan,
          });
          // attributes.push({
          //   key: 'cardDetails',
          //   value: JSON.stringify(selectedCardDetails),
          // });
        }

        if (selectedBeneficiary) {
          attributes.push({
            key: 'BeneficiaryId',
            value: selectedBeneficiary.beneficiaryId,
          });
          // attributes.push({
          //   key: 'beneficiaryDetails',
          //   value: JSON.stringify(selectedBeneficiary),
          // });
        }

        console.log({attributes})

        const response = await API.API_Calls.HelpCenterAndSupport.createCase({
          classificationCode: classificationCode || '',
          caseDescription: caseDescription,
          attributes,
        });

        if (response.withError) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        } else {
          navigation.navigate(HELP_CENTER_ROUTES.success, {
            caseNumber: response?.body?.body?.caseNumber,
          });
        }
      } catch (error: any) {
        dispatch(SetToast(API.getErrorMessage(error?.errorCode), 'danger'));
      }
    },
    [
      classificationCode,
      selectedTransaction,
      selectedCardDetails,
      selectedProducts,
      digitalStoreOrderAttributes,
      dispatch,
      navigation,
    ]
  );

  const onBtnPress = useCallback(() => {
    formRef.current?.submitForm();
  }, []);

  return {
    config,
    isValid,
    formRef,
    submitButtonLabel,
    setIsValid,
    handleSubmit,
    onBtnPress,
  };
};

export default useController;
