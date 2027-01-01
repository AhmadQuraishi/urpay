import {useCallback, useEffect, useMemo, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation, useRoute} from '@react-navigation/native';
import {useContext as useReactContext} from 'react';
import {
  FieldAlign,
  FormConfig,
} from 'src/v2/components/organisms/formBuilder/types';
import {
  DEPENDENCY_TYPES,
  FIELD_TYPES,
  OPERATORS,
} from 'src/v2/components/organisms/formBuilder/constants';
import {Util} from 'urpay/utils/index';
import API from 'urpay/api';
import {
  getUserConsumerId,
  getUserIsPoliticallyRelated,
  getUserTierDetails,
  getPoiNumber,
  getUserDetails,
  getLoginStatus,
  getUserUpgradeConsumerRules,
} from 'urpay/redux/redux.selectors';
import {
  LOGIN_STATUS,
  SetIsTabsShowing,
  SetLoginStatus,
  SetToast,
} from 'urpay/redux/redux.actions';
import {PrivateRoutes, PublicRoutes} from 'src/v2/routes/RoutesList';
import {IScreenWithFormRef} from 'src/v2/components/templates/screens/screenWithForm/types';
import {IKYCFormData} from './types';
import {t} from 'i18next';
import {VerificationContext} from '../verification/context';
import {VerificationScreenNames} from '../verification';
import AppContext, { JUST_FINISHED_REGISTRATION } from 'urpay/utils/AppContext';

export const useKYCFormController = (
    formRef?: React.RefObject<IScreenWithFormRef>
) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const route = useRoute<any>();
  const multiStepContext = useReactContext(VerificationContext) as any;

  // Set by the UPDATE_EXPIRED_ID_KYC route: the user is renewing an expired ID,
  // so KYC is a step on the way to updating their birth date.
  const isExpiredIdKYC = !!route.params?.expiredIdKYC;

  // Selectors
  const poiNumber = useSelector(getPoiNumber);
  const tierDetails = useSelector(getUserTierDetails);
  const userDetails = useSelector(getUserDetails);
  const userConsumerId = useSelector(getUserConsumerId);
  const loginStatus = useSelector(getLoginStatus);
  const upgradeConsumerRules = useSelector(getUserUpgradeConsumerRules);
  const isKidsMode = useMemo(() => AppContext.isKidMode(), []);
  const isDormant = useMemo(
    () =>
      Util.Functions.isKYCRequired(
        (upgradeConsumerRules as any)?.kycRequiredReason
      ) &&
      [
        Util.Constants.KYC_REQUIRED_REASON.DORMANT,
        Util.Constants.KYC_REQUIRED_REASON.DORMANT_UNCLAIMED,
      ].some(
        (item) => item === (upgradeConsumerRules as any)?.kycRequiredReason
      ),
    [upgradeConsumerRules]
  );
  const jobCategory = useMemo(
      () => Util.RemoteConfig.getJobCategory() || null,
      []
  );

  // Form configuration
  const formConfig = useMemo(() => {
    const config = {
      id: 'kycForm',
      sections: [
        {
          name: 'employmentData',
          fields: [
            {
              name: 'employmentStatus',
              label: t('KYC.employmentStatus'),
              modalTitle: t('KYC.employmentStatus'),
              modalSubtitle: t('neopInfo.Details.ErrorMsg4'),
              type: FIELD_TYPES.SELECT,
              required: true,
              disabled: isKidsMode,
              options: Util.Constants.EMPLOYMENT_STATUS,
              order: 1,
            },
            {
              name: 'employer',
              placeholder: t('KYC.employer'),
              type: FIELD_TYPES.TEXT,
              conditional: {
                show: [
                  {
                    field: 'employmentStatus',
                    operator: OPERATORS.NOT_IN,
                    value: ['Home Maker', 'Retired', 'Student', 'Unemployed'],
                    action: DEPENDENCY_TYPES.REQUIRED,
                  },
                ],
              },
              order: 2,
            },
            {
              name: 'basicIncomeSource',
              label: t('KYC.basicIncomeSource'),
              modalTitle: t('KYC.basicIncomeSource'),
              modalSubtitle: t('neopInfo.Details.ErrorMsg3'),
              required: true,
              type: FIELD_TYPES.SELECT,
              options: Util.Constants.BASIC_INCOME_SOURCE,
              order: 3,
            },
            {
              name: 'jobCategory',
              label: t('KYC.jobCategory'),
              modalTitle: t('KYC.jobCategory'),
              modalSubtitle: t('neopInfo.Details.ErrorMsg2'),
              type: FIELD_TYPES.SELECT,
              options: jobCategory,
              order: 4,
              conditional: {
                show: [
                  {
                    field: 'employmentStatus',
                    operator: OPERATORS.NOT_IN,
                    value: ['Home Maker', 'Retired', 'Student', 'Unemployed'],
                    action: DEPENDENCY_TYPES.REQUIRED,
                  },
                ],
              },
            },
            {
              name: 'incomeRange',
              label: t('KYC.incomeRange'),
              modalTitle: t('KYC.incomeRange'),
              modalSubtitle: t('neopInfo.Details.ErrorMsg1'),
              options: Util.Constants.INCOME_RANGE,
              required: true,
              type: FIELD_TYPES.SELECT,
              order: 5,
            },
            // {
            //     name: "email",
            //     placeholder: t('neopDashboard.Info.Label3'),
            //     type: FIELD_TYPES.EMAIL,
            //     helpText: t('neopDashboard.Info.Hint'),
            //     order: 7,
            // },
          ],
          order: 1,
        },
      ],
    };
    if (tierDetails.code !== Util.Constants.TIER_CODES.FAMILY) {
      config.sections[0].fields.push({
        name: 'isPoliticallyRelated',
        options: [
          {
            label: t('neopDashboard.Info.Toggle'),
            value: 'isPolitically',
          },
        ],
        type: FIELD_TYPES.SWITCH,
        order: 7,
        align: 'end' as FieldAlign,
      });
    }
    return config;
  }, [jobCategory, isKidsMode]);

  // Data fetching function
  const fetchData = useCallback(async (): Promise<IKYCFormData> => {
    if (
      [
        Util.Constants.TIER_CODES.FULL,
        Util.Constants.TIER_CODES.PAYROLL,
      ].includes(tierDetails.code) &&
      !userDetails?.kycDate
    ) {
      return await getProspectKyc();
    } else {
      return await getConsumerKyc();
    }
  }, [userDetails?.kycDate]);

  const getConsumerKyc = useCallback(async (): Promise<IKYCFormData> => {
    try {
      const response = await API.API_Calls.ConsumerMng.getConsumerDetails({
        consumerId: userDetails.consumerId,
        invalidateCache: false,
      });

      if (response.withError === true) {
        return {};
      }

      const ConsumerKyc = response?.body;

      if (!tierDetails?.code) {
        await Util.SharedProcess.GetTierDetails(ConsumerKyc.wallets[0].tierId);
      }

      return {
        incomeRange: ConsumerKyc?.incomeRange,
        jobCategory: ConsumerKyc?.jobCategory,
        basicIncomeSource: ConsumerKyc?.basicIncomeSource,
        employer: ConsumerKyc?.employer,
        employmentStatus: ConsumerKyc?.employmentStatus,
        isPoliticallyRelated: ConsumerKyc?.isPoliticallyRelated,
      };
    } catch (e) {
      console.error('Error fetching consumer KYC:', e);
      throw e;
    }
  }, [userDetails?.consumerId]);

  const getProspectKyc = useCallback(async (): Promise<IKYCFormData> => {
    try {
      const response = await API.API_Calls.Authentication.getProspectKyc({
        poiNumber: poiNumber,
        poiType: Util.Functions.GetIDType(poiNumber),
      });

      if (response.withError === true) {
        return {};
      }

      const prospectsKyc = response?.body;
      return {
        incomeRange: prospectsKyc?.incomeRange,
        jobCategory: prospectsKyc?.jobCategory,
        basicIncomeSource: prospectsKyc?.basicIncomeSource,
        employer: prospectsKyc?.employer,
        employmentStatus: prospectsKyc?.employmentStatus,
        isPoliticallyRelated: prospectsKyc?.isPoliticallyRelated,
      };
    } catch (e) {
      console.error('Error fetching prospect KYC:', e);
      throw e;
    }
  }, [poiNumber]);

  // Form submission handler
  const onSubmit = useCallback(
      async (values: IKYCFormData) => {
        if (multiStepContext) {
          multiStepContext.setSubmitting(true);
        }

        try {
          const extraReqObj = {
            employer: '',
            jobCategory: '',
          };

          const employmentStatusesExcluded = [
            'Home Maker',
            'Retired',
            'Student',
            'Unemployed',
          ];
          const isEmploymentStatusValid = !employmentStatusesExcluded.includes(
              values.employmentStatus || ''
          );

          if (isEmploymentStatusValid) {
            extraReqObj.jobCategory = values.jobCategory || '';
            extraReqObj.employer = values.employer || '';
          }
          const body = {
            incomeRange: values.incomeRange || '',
            basicIncomeSource: values.basicIncomeSource || '',
            employmentStatus: values.employmentStatus || '',
            email: values.email || '',
            consumerId: userConsumerId,
            isPoliticallyRelated: values.isPoliticallyRelated || false,
            jobTitle: values.jobTitle || '',
            ...extraReqObj,
          };

        const method = isDormant ? 'reactivateDormantAccount' : 'updateKYC';
        const response = await API.API_Calls.Authentication[method](body);
          if (response.withError === true) {
            if (multiStepContext) {
              dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_LOGGED_IN));
            }
            dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          } else {
            const isInRegistration = AppContext.get(JUST_FINISHED_REGISTRATION, true) === true
            || navigation
                .getState()
                ?.routes?.some(
                    (route) =>
                        route.name === VerificationScreenNames.MAIN_VERIFICATION
                );
            if (loginStatus !== LOGIN_STATUS.USER_LOGGED_IN && isInRegistration) {
              const isCardPromptEntitled = Util.Functions.IsItemEntitled(
                  Util.Constants.ITEM_ENTITLEMENTS.REGISTRATION_CARD_ISSUEANCE
              ).entitled;

              if (isCardPromptEntitled) {
                navigation.navigate(
                    PublicRoutes.AUTHENTICATION.ISSUE_CARD as never
                );
              } else {
                navigation.navigate(
                PublicRoutes.AUTHENTICATION.REGISTRATION_SUCCESS as never,
                {
                  isFromDormantOrExpiredKYC: isDormant,
                }
                );
              }
            } else if (isExpiredIdKYC) {
              navigation.navigate(
                  PrivateRoutes.DASHBOARD.UPDATE_BIRTH_DATE as never
              );
            } else {
              navigation.navigate(PrivateRoutes.DASHBOARD.RESULT_KYC as never);
            }
          }
        } catch (e: any) {
          console.error('Error submitting KYC form:', e);
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));

          if (multiStepContext) {
            dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_LOGGED_IN));
          }
          return;
        } finally {
          try {
            await Util.SharedProcess.GetConsumerDetails(userConsumerId, true);
          } catch (e) {
            // We are not going to show any error message in case we are not able to get the consumer details
            console.error('Error getting consumer details:', e);
          } finally {
            if (multiStepContext) {
              multiStepContext.setSubmitting(false);
            }
          }
        }
      },
      [
        multiStepContext,
        userConsumerId,
        loginStatus,
        navigation,
        dispatch,
        isExpiredIdKYC,
      isDormant,
      ]
  );

  const onFieldChange = useCallback(
      (fieldName: string, value: any) => {
        // Kids are not taken through the PEP flow, the toggle value is taken as is
        if (isKidsMode) {
          return;
        }
        if (fieldName === 'isPoliticallyRelated' && value === true) {
          navigation.navigate(
              PrivateRoutes.DASHBOARD.PEP_FLOW as never,
              {
                onSuccess: () => {
                  // Success, do nothing (keep toggle true)
                },
                onCancel: () => {
                  // Cancel, set toggle back to false
                  formRef?.current?.formRef.current?.setFieldValue(
                      'isPoliticallyRelated',
                      false
                  );
                },
              } as never
          );
        }
      },
      [navigation, formRef, isKidsMode]
  );

  const canGoBack = useMemo(() => {
    try {
      const isInRegistrationFlow = AppContext.get(JUST_FINISHED_REGISTRATION) === true;
      const hasHistory = navigation.canGoBack();
      return hasHistory && !isInRegistrationFlow;
    } catch (error) {
      console.error('Error determining canGoBack:', error);
      return true; // Default to true if there's an error
    }
  }, [navigation]);

  return {
    formConfig,
    fetchData,
    onSubmit,
    onFieldChange,
    isExpiredIdKYC,
    canGoBack,
  };
};
