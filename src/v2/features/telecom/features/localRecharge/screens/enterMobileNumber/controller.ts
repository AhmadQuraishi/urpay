import { useCallback, useMemo, useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation, useRoute } from '@react-navigation/native';
import API from 'urpay/api';
import { getUserWallets } from 'urpay/redux/redux.selectors';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { IFormBuilderRef } from 'src/v2/components/organisms/formBuilder';
import {
  FIELD_TYPES,
  VALIDATION_TYPES,
} from 'src/v2/components/organisms/formBuilder/constants';
import { useLocalRechargeContext } from '../../context';
import { SetToast } from 'urpay/redux/redux.actions/setToast';
import { IContactListSheetRef } from 'src/v2/components/templates/sheets/contactListSheet';
import languageUtil from 'urpay/utils/languageUtil';
import { PROVIDERS, PROVIDERS_SUFFIX } from '../../../../util/constants';
import {
  isValidSaudiMobileNumber,
  normalizeSaudiMobileNumber,
  sanitizeMobileNumberInput,
  toApiMobileNumber,
} from '../../utils/mobileNumber';
import { validateRechargeFee } from '../../api/validateRechargeFee';

const useController = (
  contactListSheetRef: React.RefObject<IContactListSheetRef | null>
) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const route = useRoute();
  const formRef = useRef<IFormBuilderRef>(null);
  const context = useLocalRechargeContext();
  const userWallets = useSelector(getUserWallets);

  // Prefer context; fall back to navigation params for entry points (e.g. the
  // marketplace) that deliver the recharge data via params.
  const routeParams = (route.params || {}) as {
    provider?: any;
    product?: any;
  };

  const {
    provider: contextProvider,
    amount,
    product: contextProduct,
    isEditMode,
    setIsEditMode,
    mobileNumber: contextMobileNumber,
  } = context;

  const provider = contextProvider ?? routeParams.provider;
  const rawProduct = contextProduct ?? routeParams.product;

  // The marketplace entry passes a product shaped with `productId`/`totalAmount`
  // instead of the standard `id`/`priceWithVat`; normalize both shapes.
  const product = useMemo(() => {
    if (!rawProduct) return rawProduct;
    return {
      ...rawProduct,
      id: rawProduct.id ?? rawProduct.productId,
      type: rawProduct.type ?? rawProduct.productType,
      priceWithVat: rawProduct.priceWithVat ?? rawProduct.totalAmount,
      productNameEn: rawProduct.productNameEn ?? rawProduct.productName,
      productNameAr: rawProduct.productNameAr ?? rawProduct.productName,
    };
  }, [rawProduct]);

  // Hydrate context from route params (marketplace entry) so downstream screens
  // can rely solely on context.
  useEffect(() => {
    if (routeParams.provider) {
      context.setProvider(routeParams.provider);
    }
    if (routeParams.product) {
      context.setProduct(product);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [isFormValid, setIsFormValid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const providerId = useMemo(() => String(provider?.id || ''), [provider]);
  const screenNameSuffix = PROVIDERS_SUFFIX[providerId];

  // Pre-fill the form with mobile number from context when in edit mode
  const initialMobileNumber = useMemo(
    () => (isEditMode ? normalizeSaudiMobileNumber(contextMobileNumber) : ''),
    [isEditMode, contextMobileNumber]
  );

  const formConfig = useMemo(() => {
    const allowServiceNumbers = ![PROVIDERS.ZAIN, PROVIDERS.MOBILY].includes(
      providerId
    );

    return {
      id: 'telecom-enter-mobile-number',
      initialValues: { mobileNumber: initialMobileNumber },
      sections: [
        {
          name: 'mobile-number-section',
          order: 1,
          fields: [
            {
              name: 'mobileNumber',
              label: { key: 'neoC&P.MobilyNum.Label1' },
              type: FIELD_TYPES.TEXT,
              required: true,
              fieldFormatter: sanitizeMobileNumberInput,
              defaultValue: initialMobileNumber,
              validation: [
                {
                  type: VALIDATION_TYPES.REQUIRED,
                  message: {key:'W2W.Mobile.Validation.Required'},
                },
                {
                  type: VALIDATION_TYPES.CUSTOM,
                  custom: (value: string) =>
                    isValidSaudiMobileNumber(value, allowServiceNumbers),
                  message: { key: 'W2W.Mobile.Validation.Invalid' },
                },
              ],
            },
          ],
        },
      ],
    };
  }, [providerId, initialMobileNumber]);

  const handleValidityChange = useCallback((isValid: boolean) => {
    setIsFormValid(isValid);
  }, []);

  const handleSubmittingChange = useCallback((submitting: boolean) => {
    setIsSubmitting(submitting);
  }, []);

  const submitMobileNumber = useCallback(
    async (rawMobileNumber: string, rechargerName: string | null = null) => {
      const mobileNumber = normalizeSaudiMobileNumber(rawMobileNumber);
      const walletNumber = userWallets?.[0]?.id;
      if (!mobileNumber || !providerId || !product || !walletNumber) {
        return;
      }

      setIsSubmitting(true);
      try {
        const executeData = await validateRechargeFee({
          providerId,
          serviceNumber: toApiMobileNumber(mobileNumber),
          walletNumber,
          productId: product.id,
        });

        context.setMobileNumber(mobileNumber);
        context.setRechargerName(rechargerName);
        context.setExecuteData(executeData);
        setIsEditMode(false);

        if (isEditMode) {
          navigation.goBack();
        } else {
          (navigation as any).navigate(
            PrivateRoutes.TELECOM.LOCAL.CONFIRMATION,
            { screenNameSuffix }
          );
        }
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      } finally {
        setIsSubmitting(false);
      }
    },
    [
      navigation,
      providerId,
      product,
      context,
      dispatch,
      userWallets,
      isEditMode,
      setIsEditMode,
    ]
  );

  const handleOpenContacts = useCallback(
    (contact?: any) => {
      if (!contact) {
        contactListSheetRef.current?.open();
        return;
      }

      contactListSheetRef.current?.close();
      submitMobileNumber(
        contact.mobile,
        contact.fullName || languageUtil.GetVariableTranslation(contact.name)
      );
    },
    [submitMobileNumber, contactListSheetRef]
  );

  const handleFormSubmit = useCallback(
    (values: { mobileNumber?: string }) =>
      submitMobileNumber(values.mobileNumber || ''),
    [submitMobileNumber]
  );

  const handleNext = useCallback(() => {
    formRef.current?.submitForm();
  }, []);

  return {
    formConfig,
    formRef,
    isFormValid,
    isSubmitting,
    handleValidityChange,
    handleSubmittingChange,
    handleOpenContacts,
    handleFormSubmit,
    handleNext,
    provider,
    product,
    isEditMode,
  };
};

export default useController;
