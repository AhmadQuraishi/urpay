import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import API from 'src/api';
import { SetToast } from 'src/redux/redux.actions';
import { getUserAddress } from 'urpay/redux/redux.selectors';
import { useTheme } from 'src/Theme/useTheme';
import type { ICellViewProps } from 'src/v2/components/molecules/cellView';
import type { IKeyValViewProps } from 'src/v2/components/molecules/KeyValCellView';
import type { IChoiceChipProps } from 'src/v2/components/organisms/choiceBar';
import type { IFlexablePickerOnClick } from 'src/v2/components/molecules/customDatePicker/flexiblePicker/utils/interface';
import { useTravelINSFlow } from 'src/v2/features/travelINS/routes/context';
import type { TravelINSNavProp } from 'src/v2/features/travelINS/routes/types';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import type {
  TravelINSDuration,
  TravelINSTraveler,
} from 'src/v2/features/travelINS/routes/types';
import { dateFormatter } from 'src/util/dateUtil.ts';
import uuid from 'react-native-uuid';
import moment from 'moment/moment';
import TravelINSUtils from 'src/v2/features/travelINS/utils/functions.ts';
import { LabelTranslationType } from 'src/v2/components/atoms/text';
import { Util } from 'src/util';

export type {
  TravelINSDuration,
  TravelINSTraveler,
} from 'src/v2/features/travelINS/routes/types';

export const ONE_TRIP_MAX_DURATION = 180;

export const useTakafulINSDurationController = () => {
  const navigation = useNavigation<TravelINSNavProp>();
  const dispatch = useDispatch();
  const address = useSelector(getUserAddress);

  const { i18n } = useTranslation();
  const { AppStylesV2 } = useTheme();
  const {
    tripType,
    formValues,
    tripDuration,
    setTripDuration,
    setPolicyId,
    setPlans,
    setRateCode,
  } = useTravelINSFlow();
  const [isCreatingDraft, setIsCreatingDraft] = useState(false);
  const name = formValues?.name;
  const passport = formValues?.passport;
  const { selectedDuration, selectedTraveler, startDate, endDate } =
    tripDuration;

  useEffect(() => {
    setTripDuration({
      selectedDuration: 'oneTrip',
      selectedTraveler: 'alone',
    });
  }, []);

  const durationInDays = useMemo(() => {
    if (endDate && startDate) {
      return (
        moment(endDate)
          .startOf('day')
          .diff(moment(startDate).startOf('day'), 'days') + 1
      );
    }
    return 0;
  }, [startDate, endDate]);

  const maxStartDate = useMemo(() => moment().add(6, 'months'), []);

  const dateErrorMsg: LabelTranslationType | undefined = useMemo(() => {
    if (selectedDuration === 'oneTrip') {
      if (durationInDays > ONE_TRIP_MAX_DURATION) {
        return { key: 'neopC&P.Duration.Hint' };
      }
    }
    if (startDate && moment(startDate).isAfter(maxStartDate)) {
      return {
        key: 'neopC&P.Duration.ErrorMsg',
        interpolationMap: { date: dateFormatter(maxStartDate.toString()) },
      };
    }
  }, [durationInDays, maxStartDate, selectedDuration, startDate]);

  const config = useMemo(() => Util.RemoteConfig.getTakafulTravelConfig(), []);

  const onDurationPress = useCallback(
    (duration: TravelINSDuration) => {
      setTripDuration((current) => {
        if (duration === current.selectedDuration) return current;

        if (duration === 'oneTrip' || current.selectedDuration === 'oneTrip') {
          return {
            ...current,
            selectedDuration: duration,
            startDate: undefined,
            endDate: undefined,
          };
        }

        return {
          ...current,
          selectedDuration: duration,
          endDate: current.startDate
            ? TravelINSUtils.GetPolicyEndDate(current.startDate, duration)
            : undefined,
        };
      });
    },
    [setTripDuration]
  );

  const onTravelerPress = useCallback(
    (traveler: TravelINSTraveler) => {
      setTripDuration((current) => ({
        ...current,
        selectedTraveler: traveler,
      }));
    },
    [setTripDuration]
  );

  const onDateRangeChange = useCallback<IFlexablePickerOnClick>(
    ({ startDate: selectedStartDate, endDate: selectedEndDate }) => {
      setTripDuration((current) => ({
        ...current,
        startDate: selectedStartDate,
        endDate: selectedEndDate,
      }));
    },
    [setTripDuration]
  );

  const onPolicyStartDateChange = useCallback<IFlexablePickerOnClick>(
    ({ startDate: selectedStartDate }) => {
      setTripDuration((current) => ({
        ...current,
        startDate: selectedStartDate,
        endDate:
          selectedStartDate && current.selectedDuration !== 'oneTrip'
            ? TravelINSUtils.GetPolicyEndDate(
                selectedStartDate,
                current.selectedDuration
              )
            : undefined,
      }));
    },
    [setTripDuration]
  );

  const onNextPress = useCallback(async () => {
    if (!startDate || !endDate || !formValues || isCreatingDraft) return;

    const formatDate = (date: string) =>
      dateFormatter(date, false, 'YYYY-MM-DD');

    const fullNameParts = formValues.name.trim().split(/\s+/);
    const arabicNameParts = formValues.arabicName.trim()
      ? formValues.arabicName.trim().split(/\s+/)
      : fullNameParts;

    const maritalStatusId = TravelINSUtils.GetMaritalStatusId(
      formValues.maritalStatus,
      formValues.gender
    );

    try {
      setIsCreatingDraft(true);

      const response = await API.API_Calls.TravelINS.createDraftPolicy({
        addressDetails: {
          address1: `${address?.buildingNumber ?? ''}, ${
            address?.streetName ?? ''
          }`,
          address2: `${address?.additionalNumber ?? ''}, ${
            address?.district ?? ''
          }`,
          city: address?.city || '-',
          cityAr: address?.city || '-',
          districtAr: address?.district || '-',
          district: address?.district || '',
          postalCode: address?.postalCode ?? '-',
          region: address?.region ?? '-',
          regionAr: '-',
          street: address?.streetName ?? '-',
          // The stored address has no separate Arabic street value.
          streetAr: address?.streetName ?? '',
          cityId: '-',
          districtId: '-',
          regionId: '-',
        },
        insuredPerson: {
          idExpiry: formatDate(formValues.idExpiry),
          age: Number(formValues.age),
          dateOfBirth: formatDate(formValues.dob),
          email: formValues.email,
          firstName: fullNameParts[0] || '-',
          firstNameAr: arabicNameParts[0] || '-',
          gender: formValues.gender?.toUpperCase(),
          lastName:
            fullNameParts.length > 1
              ? fullNameParts[fullNameParts.length - 1]
              : '-',
          lastNameAr:
            arabicNameParts.length > 1
              ? arabicNameParts[arabicNameParts.length - 1]
              : '-',
          maritalStatus: maritalStatusId,
          mobileNo: formValues.mobile,
          name: formValues.name,
          nationalId: formValues.poi,
          nationality: formValues.nationality,
          passportNo: formValues.passport,
          secondName:
            fullNameParts.length > 2
              ? fullNameParts.slice(1, -1).join(' ')
              : '-',
          secondNameAr:
            arabicNameParts.length > 2
              ? arabicNameParts.slice(1, -1).join(' ')
              : '-',
        },
        travelDetails: {
          endDate: formatDate(endDate),
          groupType: 'INDIVIDUAL',
          language: i18n.language.split('-')[0].toLowerCase(),
          numberOfMembers: 1,
          packageType: config.packageType,
          planType: config.planType,
          productId: config.productId,
          referenceId: uuid.v4(),
          startDate: formatDate(startDate),
          tripDuration: durationInDays,
          tripType:
            config.tripTypeId?.[selectedDuration] || config.tripTypeId?.default,
        },
      });

      if (response.withError) {
        throw response;
      }

      const policyIdFromResponse = response.body.policyId;
      setPolicyId(policyIdFromResponse);

      const plansResponse = await API.API_Calls.TravelINS.getTripPlans(
        policyIdFromResponse
      );

      if (plansResponse.withError) {
        throw plansResponse;
      }

      const products = plansResponse.body?.Products || [];
      setPlans(products);
      setRateCode(plansResponse.body?.RateCode);

      navigation.navigate(PrivateRoutes.TRAVEL_INS.PLANS);
    } catch (error: any) {
      dispatch(
        SetToast(API.getErrorMessage(error?.errorCode, error), 'danger')
      );
    } finally {
      setIsCreatingDraft(false);
    }
  }, [
    dispatch,
    endDate,
    formValues,
    i18n.language,
    isCreatingDraft,
    navigation,
    address,
    setPolicyId,
    setPlans,
    setRateCode,
    startDate,
    tripType.type,
    config,
    selectedDuration,
  ]);

  const firstSelectableDate = useMemo(() => {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    date.setHours(0, 0, 0, 0);
    return date;
  }, []);

  const headerProps = useMemo(
    () => ({
      headerLabel: { key: 'neopC&P.Duration.Title' },
      stepsProps: {
        currentStep: 3,
        steps: 4,
      },
      closeIndicator: 'BOTH' as const,
    }),
    []
  );

  const footerProps = useMemo(() => {
    const disabled = !startDate || !endDate || !!dateErrorMsg;
    const loading = isCreatingDraft;
    return {
      primaryButton: {
        label: { key: 'General.Next' },
        onPress: onNextPress,
        loading,
        disabled: disabled || loading,
      },
    };
  }, [endDate, isCreatingDraft, onNextPress, startDate, dateErrorMsg]);

  const tripSummaryProps = useMemo<ICellViewProps>(
    () => ({
      id: 'trip-summary',
      subtitle: { key: 'Takaful.Dets.Label1' },
      title: name,
      avatar: {
        iconName: 'person#revamp',
        fill: AppStylesV2.content_accent,
      },
    }),
    [AppStylesV2, name]
  );

  const tripTypeProps = useMemo<ICellViewProps>(
    () => ({
      type: 'bordered-primary',
      id: '1',
      title: { key: 'neopC&P.TripType.Label1' },
      subtitle: { key: 'neopC&P.TravelDets.Label4' },
      avatar: {
        iconName: 'world#revamp',
        fill: AppStylesV2.new_color_73,
        backgroundColor: AppStylesV2.background_default,
      },
    }),
    [AppStylesV2]
  );

  const details = useMemo<IKeyValViewProps[]>(
    () => [
      {
        id: 'trip-type',
        title: { key: 'neopC&P.InsuTravel.Placeholder6' },
        subtitle: passport,
      },
      {
        id: 'geographical-limit',
        title: { key: 'Product.Label' },
        subtitle: { key: 'neopC&P.TripType.Label2' },
      },
    ],
    [passport]
  );

  const durationOptions = useMemo<IChoiceChipProps<TravelINSDuration>[]>(
    () => [
      {
        label: { key: 'neopC&P.Duration.Tab1' },
        payload: 'oneTrip',
      },
      {
        label: { key: 'neopC&P.Duration.Tab2' },
        payload: 'oneYear',
      },
      {
        label: { key: 'neopC&P.Duration.Tab3' },
        payload: 'twoYear',
      },
    ],
    []
  );

  const selectedDurationIndex = useMemo(
    () =>
      durationOptions.findIndex(
        (option) => option.payload === selectedDuration
      ),
    [durationOptions, selectedDuration]
  );

  const travelerOptions = useMemo<ICellViewProps[]>(() => {
    const options: {
      id: TravelINSTraveler;
      title: { key: string };
      avatar: NonNullable<ICellViewProps['avatar']>;
      banner?: ICellViewProps['banner'];
    }[] = [
      {
        id: 'alone',
        title: { key: 'neopC&P.Duration.Option1' },
        avatar: {
          iconName: 'person#revamp',
          backgroundColor: 'transparent',
        },
      },
      {
        id: 'family',
        title: { key: 'neopC&P.Duration.Option2' },
        avatar: {
          iconName: 'PeopleGroupII',
          backgroundColor: 'transparent',
        },
        banner: {
          icon: { name: 'FlashII' },
          label: { key: 'ComingSoon.Tag1' },
        },
      },
      {
        id: 'friends',
        title: { key: 'neopC&P.Duration.Option3' },
        avatar: {
          iconName: 'peopleCircle',
          backgroundColor: 'transparent',
        },
        banner: {
          icon: { name: 'FlashII' },
          label: { key: 'ComingSoon.Tag1' },
        },
      },
    ];

    return options.map((traveler) => ({
      ...traveler,
      radioButtonProps: {
        id: traveler.id,
        selected: selectedTraveler === traveler.id,
        disabled: traveler.id !== 'alone',
        showSelectionBackground: true,
        onSelect: onTravelerPress,
      },
    }));
  }, [onTravelerPress, selectedTraveler]);

  return {
    headerProps,
    footerProps,
    tripSummaryProps,
    tripTypeProps,
    details,
    dateErrorMsg,
    maxStartDate,
    durationInDays,
    durationOptions,
    selectedDurationIndex,
    travelerOptions,
    selectedDuration,
    startDate,
    endDate,
    firstSelectableDate,
    onDurationPress,
    onDateRangeChange,
    onPolicyStartDateChange,
  };
};
