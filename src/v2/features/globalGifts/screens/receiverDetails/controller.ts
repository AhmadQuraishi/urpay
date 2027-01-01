import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/core';
import type { IContactListSheetRef } from 'src/v2/components/templates/sheets/contactListSheet';
import languageUtil from 'src/util/languageUtil';
import type { CountryItem } from 'src/util/types.remote-config';
import type { IFormBuilderRef } from 'src/v2/components/organisms/formBuilder';
import { FormConfig } from 'src/v2/components/organisms/formBuilder/types';
import { VALIDATION_TYPES } from 'src/v2/components/organisms/formBuilder/constants';
import API from 'urpay/api';
import { Util } from 'src/util';
import { useDispatch } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import type { IFeaturedProduct } from 'src/v2/features/globalGifts/components/FeaturedProductCard';

export interface IReceiverDetailsValues {
  firstName: string;
  lastName: string;
  mobileNumber: string;
  country: string;
  state: string;
  city: string;
  streetName: string;
  postalCode: string;
  // addMessage?: boolean;
  message?: string;
}

const MESSAGE_MAX_LENGTH = 60;

// Patterns come from remote config (regexConfig.globalGifts); a missing/invalid one skips that check.
// Accepts a plain pattern string or the "/pattern/flags" literal form
const toRegex = (value: unknown): RegExp | undefined => {
  if (typeof value !== 'string' || !value.trim()) {
    return undefined;
  }
  const text = value.trim();
  const literal = text.match(/^\/(.*)\/([a-z]*)$/s);
  try {
    return literal ? new RegExp(literal[1], literal[2]) : new RegExp(text);
  } catch {
    return undefined;
  }
};

const INVALID_TEXT_MESSAGE = { key: 'family.messages.familyRequestName' };

const getCountryName = (country?: CountryItem): string =>
  (country && languageUtil.GetCountryValue(country.code, country.name_en)) ||
  country?.name_en ||
  country?.code ||
  '';

const useController = () => {
  const { params } = useRoute<any>();
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const product: IFeaturedProduct | undefined = params?.product;
  const country: CountryItem | undefined = params?.country;
  // Present when returning from the review screen to edit previously entered details
  const receiver: IReceiverDetailsValues | undefined = params?.receiver;
  const countryName = useMemo(() => getCountryName(country), [country]);

  const { lettersRegex, addressPattern, messagePattern, phonePattern } = useMemo(() => {
    const config = Util.RemoteConfig.getRegexConfig()?.globalGifts;
    return {
      lettersRegex: toRegex(config?.letters),
      addressPattern: toRegex(config?.addressPattern)?.source,
      messagePattern: toRegex(config?.messagePattern)?.source,
      phonePattern: toRegex(config?.phonePattern)?.source,
    };
  }, []);
  const isLettersOnly = useCallback(
    (value: string) => !lettersRegex || lettersRegex.test(value),
    [lettersRegex]
  );

  const contactRef = useRef<IFormBuilderRef>(null);
  const contactsSheetRef = useRef<IContactListSheetRef>(null);

  const handleOpenContacts = useCallback(() => {
    contactsSheetRef.current?.open();
  }, []);

  const contactFormConfig: FormConfig = useMemo(
    () => ({
      id: 'global-gifts-receiver-contact',
      sections: [
        {
          name: 'contactDetails',
          order: 1,
          fields: [
            {
              name: 'firstName',
              type: 'text',
              label: { key: 'neopGlobalGifts.ReceiverDets.Label1' },
              placeholder: { key: 'neopGlobalGifts.ReceiverDets.Label1' },
              validation: [
                { type: VALIDATION_TYPES.REQUIRED },
                {
                  type: VALIDATION_TYPES.CUSTOM,
                  custom: isLettersOnly,
                  message: INVALID_TEXT_MESSAGE,
                },
              ],
            },
            {
              name: 'lastName',
              type: 'text',
              label: { key: 'neopGlobalGifts.ReceiverDets.Label2' },
              placeholder: { key: 'neopGlobalGifts.ReceiverDets.Label2' },
              validation: [
                { type: VALIDATION_TYPES.REQUIRED },
                {
                  type: VALIDATION_TYPES.CUSTOM,
                  custom: isLettersOnly,
                  message: INVALID_TEXT_MESSAGE,
                },
              ],
            },
            {
              name: 'mobileNumber',
              type: 'phone',
              label: { key: 'neopGlobalGifts.ReceiverDets.Label3' },
              placeholder: { key: 'neopGlobalGifts.ReceiverDets.Label3' },
              // withCountryCode: true,
              validation: [
                { type: VALIDATION_TYPES.REQUIRED },
                ...(phonePattern
                  ? [
                      {
                        type: VALIDATION_TYPES.PATTERN,
                        pattern: phonePattern,
                        message: { key: 'errorCodes.E800847' },
                      },
                    ]
                  : []),
              ],
            },
          ],
        },
      ],
    }),
    [isLettersOnly, phonePattern]
  );

  const addressFormConfig: FormConfig = useMemo(
    () => ({
      id: 'global-gifts-receiver-address',
      sections: [
        {
          name: 'addressDetails',
          order: 1,
          fields: [
            {
              name: 'country',
              type: 'text',
              label: { key: 'neopGlobalGifts.ReceiverDets.Label4' },
              disabled: true,
              validation: [{ type: VALIDATION_TYPES.REQUIRED }],
            },
            {
              name: 'state',
              type: 'text',
              label: { key: 'neopGlobalGifts.ReceiverDets.Label5' },
              placeholder: { key: 'neopGlobalGifts.ReceiverDets.Label5' },
              validation: [
                { type: VALIDATION_TYPES.REQUIRED },
                {
                  type: VALIDATION_TYPES.CUSTOM,
                  custom: isLettersOnly,
                  message: INVALID_TEXT_MESSAGE,
                },
              ],
            },
            {
              name: 'city',
              type: 'text',
              label: { key: 'neopGlobalGifts.ReceiverDets.Label6' },
              placeholder: { key: 'neopGlobalGifts.ReceiverDets.Label6' },
              validation: [
                { type: VALIDATION_TYPES.REQUIRED },
                {
                  type: VALIDATION_TYPES.CUSTOM,
                  custom: isLettersOnly,
                  message: INVALID_TEXT_MESSAGE,
                },
              ],
            },
            {
              name: 'streetName',
              type: 'text',
              label: { key: 'neopGlobalGifts.ReceiverDets.Label7' },
              placeholder: { key: 'neopGlobalGifts.ReceiverDets.Label7' },
              validation: [
                { type: VALIDATION_TYPES.REQUIRED },
                ...(addressPattern
                  ? [
                      {
                        type: VALIDATION_TYPES.PATTERN,
                        pattern: addressPattern,
                        message: INVALID_TEXT_MESSAGE,
                      },
                    ]
                  : []),
              ],
            },
            {
              name: 'postalCode',
              type: 'number',
              label: { key: 'neopGlobalGifts.ReceiverDets.Label8' },
              placeholder: { key: 'neopGlobalGifts.ReceiverDets.Label8' },
              validation: [{ type: VALIDATION_TYPES.REQUIRED }],
            },
          ],
        },
      ],
    }),
    [isLettersOnly, addressPattern]
  );

  const contactInitialValues = useMemo(
    () => ({
      firstName: receiver?.firstName ?? '',
      lastName: receiver?.lastName ?? '',
      mobileNumber: receiver?.mobileNumber ?? '',
    }),
    [receiver]
  );

  const messageFormConfig: FormConfig = useMemo(
    () => ({
      id: 'global-gifts-receiver-message',
      sections: [
        {
          name: 'messageDetails',
          order: 1,
          fields: [
            {
              name: 'message',
              type: 'textarea',
              placeholder: { key: 'neopGlobalGifts.ReceiverDets.Placeholder' },
              numberOfLines: 4,
              minHeight: 112,
              maxLength: MESSAGE_MAX_LENGTH,
              validation: [
                { type: VALIDATION_TYPES.REQUIRED },
                {
                  type: VALIDATION_TYPES.MAX_LENGTH,
                  value: MESSAGE_MAX_LENGTH,
                },
                ...(messagePattern
                  ? [
                      {
                        type: VALIDATION_TYPES.PATTERN,
                        pattern: messagePattern,
                        message: INVALID_TEXT_MESSAGE,
                      },
                    ]
                  : []),
              ],
            },
          ],
        },
      ],
    }),
    [messagePattern]
  );

  const addressInitialValues = useMemo(
    () => ({
      country: countryName,
      state: receiver?.state ?? '',
      city: receiver?.city ?? '',
      streetName: receiver?.streetName ?? '',
      postalCode: receiver?.postalCode ?? '',
    }),
    [countryName, receiver]
  );

  const addressRef = useRef<IFormBuilderRef>(null);
  const messageRef = useRef<IFormBuilderRef>(null);
  const valuesRef = useRef<Record<string, any>>({
    ...contactInitialValues,
    ...addressInitialValues,
  });
  const [validity, setValidity] = useState({
    contact: false,
    address: false,
    message: false,
  });
  // const [addMessage, setAddMessage] = useState(receiver?.addMessage ?? true);
  const messageInitialValues = useMemo(
    () => ({ message: valuesRef.current.message ?? receiver?.message ?? '' }),
    // re-read the latest typed text whenever the message form is shown again
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [receiver]
  );

  // Resync when navigated back to this already-mounted screen with edited values
  useEffect(() => {
    valuesRef.current = {
      ...contactInitialValues,
      ...addressInitialValues,
      message: receiver?.message ?? '',
    };
 
  }, [receiver, contactInitialValues, addressInitialValues]);

  const handleFieldChange = useCallback((name: string, value: any) => {
    valuesRef.current = { ...valuesRef.current, [name]: value };
  }, []);

  const handleContactSelect = useCallback((contact: { mobile: string }) => {
    let number = contact.mobile;
    if (number.startsWith('+966')) {
      number = number.replace('+966', '0');
    }
    valuesRef.current = { ...valuesRef.current, mobileNumber: number };
    contactRef.current?.setFieldValue('mobileNumber', number);
    contactsSheetRef.current?.close();
  }, []);

  const handleContactValidity = useCallback(
    (contact: boolean) => setValidity((prev) => ({ ...prev, contact })),
    []
  );
  const handleAddressValidity = useCallback(
    (address: boolean) => setValidity((prev) => ({ ...prev, address })),
    []
  );
  const handleMessageValidity = useCallback(
    (message: boolean) => setValidity((prev) => ({ ...prev, message })),
    []
  );
  const noop = useCallback(() => undefined, []);

  const isValid =
    validity.contact &&
    validity.address &&
    (validity.message);

  const headerProps = useMemo(
    () => ({
      closeIndicator: 'BOTH' as const,
      headerLabel: { key: 'neopGlobalGifts.ReceiverDets.Header' },
      // stepsProps: {steps: 2, currentStep: 1},
    }),
    []
  );

  const handleNext = useCallback(async () => {
    if (!product || isSubmitting) {
      return;
    }
    const values = {
      ...valuesRef.current,
      message: valuesRef.current.message,
    } as IReceiverDetailsValues;
    setIsSubmitting(true);
    try {
      const response = await API.API_Calls.GlobalGifts.createOrder({
        orderDetails: {
          productId: product.id,
          greetingCardText: values.message ?? '',
        },
        recipientDetails: {
          firstName: values.firstName,
          lastName: values.lastName,
          phone: values.mobileNumber,
        },
        shippingAddress: {
          city: values.city,
          country: values.country,
          state: values.state,
          street: values.streetName,
          zip: values.postalCode,
        },
      });
      if (response.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      const orderId = response.body?.orderId;
      const orderResponse = await API.API_Calls.GlobalGifts.getOrders({
        limit: 1,
        offset: 0,
        orderId,
      });
      if (orderResponse.withError) {
        dispatch(
          SetToast(API.getErrorMessage(orderResponse.errorCode), 'danger')
        );
        return;
      }
      navigation.navigate(PrivateRoutes.GLOBAL_GIFTS.REVIEW_ORDER, {
        product,
        country,
        receiver: values,
        orderId,
        externalFees: Number(orderResponse.body?.orders?.[0]?.orderDetails?.externalFees) || 0,
      });
    } catch (error: any) {
      dispatch(
        SetToast(API.getErrorMessage(error?.errorCode, error), 'danger')
      );
    } finally {
      setIsSubmitting(false);
    }
  }, [navigation, dispatch, product, country, isSubmitting]);

  const footerProps = useMemo(
    () => ({
      primaryButton: {
        label: { key: 'General.Next' },
        onPress: handleNext,
        disabled: !isValid,
        loading: isSubmitting,
      },
    }),
    [handleNext, isValid, isSubmitting]
  );

  return {
    contactFormConfig,
    addressFormConfig,
    contactInitialValues,
    addressInitialValues,
    contactRef,
    contactsSheetRef,
    handleOpenContacts,
    handleContactSelect,
    addressRef,
    handleFieldChange,
    handleContactValidity,
    handleAddressValidity,
    // addMessage ,
    messageFormConfig,
    messageInitialValues,
    messageRef,
    handleMessageValidity,
    // setAddMessage,
    noop,
    headerProps,
    footerProps,
  };
};

export default useController;
