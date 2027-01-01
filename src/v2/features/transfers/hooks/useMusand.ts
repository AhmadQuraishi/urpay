import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useSelector} from 'react-redux';
import {DeviceEventEmitter, Linking, Platform} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import API from 'src/api';
import {IBeneficiaryController} from '../features/beneficiaries/screens/allBeneficiaries/useController';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {
  SalaryHistoryType,
  MUSAND_DELEGATED_LABORER_STATUS,
} from 'src/v2/features/musand/constants';
import {MUSANED_ERROR_CODES} from 'src/v2/features/musand/apis/errorCodes';
import {
  SectionListRequest,
  SectionListResponse,
  Section,
} from 'src/v2/components/organisms/screenSectionList';
import {LaborInfoListType} from 'src/v2/features/musand/apis/types';
import InviteManager from 'src/v2/features/musand/context/inviteContext';
import {useShareInviteLink} from 'src/v2/features/musand/hooks/useShareInviteLink';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import {getUserConsumerId} from 'src/redux/redux.selectors';
import {Util} from 'urpay/utils';
import remoteConfig from 'urpay/utils/remoteConfig';
import languageUtil from 'src/util/languageUtil';
import {TBeneficiariesTypes} from '../features/beneficiaries/types/index';

const DELEGATION_PAGE_SIZE = 20;
export const MUSTANED_DELEGATIONS_PENDING_REQUESTS =
  'MUSTANED_DELEGATIONS_PENDING_REQUESTS';

function mapDelegatedGroups(delegatedRes: any): MusandEmployee[] {
  const groups =
    delegatedRes?.body?.delegatedLaborers ??
    delegatedRes?.delegatedLaborers ??
    [];
  const employees: MusandEmployee[] = [];
  for (const group of groups) {
    const labor = group?.laborer ?? {};
    const laborId = String(
      labor?.laborerPoi?.poiNumber ?? labor?.laborID ?? ''
    ).trim();
    if (!laborId) continue;

    const delegationRequests: any[] = group?.delegationRequests ?? [];
    const requests =
      delegationRequests.length > 0 ? delegationRequests : [group];

    for (const req of requests) {
      const delegationRequestId = String(
        req?.id ?? req?.delegationRequestId ?? ''
      ).trim();
      employees.push({
        id: `${laborId}_${delegationRequestId || employees.length}`,
        title: labor?.laborerName || labor?.laborName || '',
        subtitle: labor?.occupationType || labor?.occupationNameEn || '',
        amount: String(labor?.monthlySalaryAmount ?? labor?.payrollAmt ?? 0),
        avatar: {
          imageName: labor?.image || '',
          badgeIconName:
            labor?.isUrpayUser || labor?.urpayUserFlag
              ? 'UrpayBadge'
              : undefined,
          size: 'small',
          text: labor?.laborerName || labor?.laborName || '',
        },
        item: {
          ...labor,
          delegationRequestId,
        },
        employeeType: 'delegated' as MusandEmployeeType,
      });
    }
  }
  return employees;
}

export type MusandEmployeeType = 'urpay' | 'nonUrpay' | 'delegated';
export type MusandEmployee = ICellViewProps & {
  employeeType: MusandEmployeeType;
};

export function groupingFunction(
  data: (TBeneficiariesTypes | MusandEmployee)[]
): Section<TBeneficiariesTypes | MusandEmployee>[] {
  const employees = data as MusandEmployee[];
  const urpay = employees.filter((e) => e.employeeType === 'urpay');
  const nonUrpay = employees.filter((e) => e.employeeType === 'nonUrpay');
  const delegated = employees.filter((e) => e.employeeType === 'delegated');
  const sections: Section<TBeneficiariesTypes | MusandEmployee>[] = [];
  if (urpay.length > 0) {
    sections.push({
      title: {key: 'neoMusaned.Salaries.Section3'},
      data: urpay,
      index: 0,
    });
  }
  if (nonUrpay.length > 0) {
    sections.push({
      title: {key: 'neoMusaned.Salaries.Section2'},
      data: nonUrpay,
      index: 1,
    });
  }
  if (delegated.length > 0) {
    sections.push({
      title: {key: 'neopMusaned.DeList.Section'},
      data: delegated,
      index: 2,
    });
  }
  return sections;
}

export function useMusand(isSelected?: boolean): IBeneficiaryController {
  const navigation = useNavigation();
  const consumerId = useSelector(getUserConsumerId);
  const consumerIdStr = consumerId ? String(consumerId) : '';
  const [count, setCount] = useState(0);
  const [version, setVersion] = useState('');
  const [userVerificationRequired, setUserVerificationRequired] =
    useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const onShareClick = useShareInviteLink();
  const employeesCountRef = useRef(0);

  const [hasPendingDelegation, setHasPendingDelegation] = useState(false);

  const delegationEntitled = Util.Functions.IsItemEntitled(
    Util.Constants.ITEM_ENTITLEMENTS.MUSANED_DELEGATION
  ).entitled;

  useEffect(() => {
    if (isSelected) {
      setVersion(new Date().toISOString());
    }
  }, [isSelected]);

  useEffect(() => {
    const unsubscribe = DeviceEventEmitter.addListener(
      MUSTANED_DELEGATIONS_PENDING_REQUESTS,
      () => {
        setVersion(new Date().toISOString());
      }
    );
    return () => {
      unsubscribe.remove();
    };
  }, []);

  const callCustomerCare = useCallback(() => {
    const tel = remoteConfig.getGeneralConfig()?.helpAndSupport?.telFromSaudi;
    const phoneNumber = Platform.select({
      android: `tel:${tel}`,
      ios: `telprompt:${tel}`,
    });

    if (!phoneNumber) return;

    Linking.canOpenURL(phoneNumber)
      .then((supported) => {
        if (supported) {
          Linking.openURL(phoneNumber);
        }
      })
      .catch(console.error);
  }, []);

  const handlePress = useCallback(
    (item: any) => {
      const id = String(item?.id ?? item?.laborID ?? '');
      if (item?.delegationRequestId) {
        // @ts-ignore
        navigation.navigate(PrivateRoutes.MUSAND.EMPLOYEE_SALARIES, {
          screen: PrivateRoutes.MUSAND.DELEGATION_DETAILS,
          params: {
            mode: 'toMe',
            delegationRequestId: item.delegationRequestId,
            showPendingRequestActions: false,
          },
        });
      } else {
        // @ts-ignore
        navigation.navigate(PrivateRoutes.MUSAND.EMPLOYEE_SALARIES, {
          screen: PrivateRoutes.MUSAND.EMPLOYEE_DETAILS,
          params: {details: item, userId: id},
        });
      }
    },
    [navigation]
  );

  const handlePayAll = useCallback(() => {
    // @ts-ignore
    navigation.navigate(PrivateRoutes.MUSAND.EMPLOYEE_SALARIES, {
      screen: PrivateRoutes.MUSAND.PAY_ALL_SALARIES,
    });
  }, [navigation]);

  const handleSchedule = useCallback(() => {
    // @ts-ignore
    navigation.navigate(PrivateRoutes.MUSAND.EMPLOYEE_SALARIES, {
      screen: PrivateRoutes.MUSAND.SCHEDULE_EMPLOYEES_LIST,
    });
  }, [navigation]);

  const handleHistory = useCallback(() => {
    // @ts-ignore
    navigation.navigate(PrivateRoutes.MUSAND.EMPLOYEE_SALARIES, {
      screen: PrivateRoutes.MUSAND.EMPLOYEE_SALARY_HISTORY,
      params: {chip: SalaryHistoryType.TRANSACTIONS, index: 0},
    });
  }, [navigation]);

  useEffect(() => {
    const sub = DeviceEventEmitter.addListener('inviteStatusChanged', () => {
      setVersion(new Date().toString());
    });
    return () => sub.remove();
  }, []);

  const fetchData = useCallback(
    async (
      request?: SectionListRequest
    ): Promise<SectionListResponse<MusandEmployee>> => {
      const offset = request?.pagination?.offset ?? 0;
      const isFirstPage = offset === 0;

      if (isFirstPage) {
        setSearchTerm(request?.search ?? '');

        const [employeesRes, delegatedRes, pendingRes] = await Promise.all([
          API.API_Calls.Musand.getMusanedLaborersInformation({}).catch(
            (e: any) => ({withError: true, errorCode: e?.errorCode ?? e?.code})
          ),

          ...(delegationEntitled && consumerIdStr
            ? [
                API.API_Calls.Musand.getMusanedDelegatedLaborerList({
                  delegatedConsumerId: consumerIdStr,
                  limit: DELEGATION_PAGE_SIZE,
                  offset: 0,
                  status: 'APPROVED',
                }).catch(() => null),
                (API.API_Calls.Musand as any)
                  .getMusanedDelegatedRequestList({
                    delegatedConsumerId: consumerIdStr,
                    status: MUSAND_DELEGATED_LABORER_STATUS.PENDING,
                    limit: 10,
                    offset: 0,
                  })
                  .catch(() => null),
              ]
            : [Promise.resolve(null), Promise.resolve(null)]),
        ]);

        const pendingCount = Number(pendingRes?.count);
        setHasPendingDelegation(
          Number.isFinite(pendingCount) && pendingCount > 0
        );

        if (employeesRes?.withError) {
          const errorCode = employeesRes?.errorCode;
          if (MUSANED_ERROR_CODES.VERIFICATION.includes(errorCode)) {
            setUserVerificationRequired(true);
            return {data: [], pagination: {total: 0}};
          }
          // silent musand error → normal empty, no call button
          if (errorCode === MUSANED_ERROR_CODES.NO_DATA_FOUND) {
            setUserVerificationRequired(false);
            return {data: [], pagination: {total: 0}};
          }
          setUserVerificationRequired(false);
          throw new Error(errorCode);
        }

        setUserVerificationRequired(false);

        const employees: MusandEmployee[] = (
          employeesRes?.laborInfoList || []
        ).map((item: LaborInfoListType) => {
          const userId = item?.laborID?.toString() || '';
          const isUrpay = Boolean(item?.urpayUserFlag);
          const inviteStatus = InviteManager.getInviteStatus(userId);

          const employee: MusandEmployee = {
            id: userId,
            title: item?.laborName || '',
            subtitle: item?.occupationNameEn || '',
            avatar: {
              imageName: item?.image || '',
              badgeIconName: isUrpay ? 'UrpayBadge' : undefined,
              size: 'small',
              text: item?.laborName || '',
            },
            item,
            employeeType: isUrpay ? 'urpay' : 'nonUrpay',
          };

          if (isUrpay) {
            employee.amount = item?.payrollAmt?.toString() || '0';
          } else {
            employee.button = {
              id: userId,
              label: {
                key: inviteStatus.invited ? 'Invited.Status' : 'Invite.Button',
              },
              size: 'small',
              type: inviteStatus.invited
                ? 'secondary_disabled'
                : 'secondary_default',
              appearance: 'button_small',
              disabled: inviteStatus.invited && !inviteStatus.canInviteAgain,
              onPress: (_id: string) => {
                if (inviteStatus.canInviteAgain) {
                  onShareClick();
                  InviteManager.markInvited(userId);
                }
              },
            };
          }

          return employee;
        });

        employeesCountRef.current = employees.length;

        const delegated = mapDelegatedGroups(delegatedRes);
        const delegatedTotal: number = delegatedRes?.body?.count ?? 0;
        const all = [...employees, ...delegated];
        setCount(all.length);

        if (request?.search) {
          const searchable = all.filter((e) => e.employeeType !== 'nonUrpay');
          const filtered = languageUtil.SearchItems(
            searchable,
            request.search,
            {en: 'title', ar: 'title'}
          );
          return {data: filtered as any};
        }

        return {
          data: all as any,
          pagination: {
            total: employees.length + delegatedTotal,
          },
        };
      } else {
        const delegatedOffset = offset - employeesCountRef.current;
        if (
          !Util.Functions.IsItemEntitled(
            Util.Constants.ITEM_ENTITLEMENTS.MUSANED_DELEGATION
          ).entitled ||
          !consumerIdStr ||
          delegatedOffset < 0
        ) {
          return {data: [], pagination: {total: 0}};
        }

        const delegatedRes =
          await API.API_Calls.Musand.getMusanedDelegatedLaborerList({
            delegatedConsumerId: consumerIdStr,
            limit: DELEGATION_PAGE_SIZE,
            offset: delegatedOffset,
            status: 'APPROVED',
          }).catch(() => null);

        const delegated = mapDelegatedGroups(delegatedRes);
        const delegatedTotal: number = delegatedRes?.body?.count ?? 0;

        return {
          data: delegated as any,
          pagination: {
            total: employeesCountRef.current + delegatedTotal,
          },
        };
      }
    },
    [consumerIdStr, onShareClick]
  );

  const handleDelegation = useCallback(() => {
    if (hasPendingDelegation) {
      // @ts-ignore
      navigation.navigate(PrivateRoutes.MUSAND.EMPLOYEE_SALARIES, {
        screen: PrivateRoutes.MUSAND.DELEGATION_PENDING_REQUESTS,
      });
    } else {
      // @ts-ignore
      navigation.navigate(PrivateRoutes.MUSAND.EMPLOYEE_SALARIES, {
        screen: PrivateRoutes.MUSAND.CREATE_DELEGATION,
      });
    }
  }, [navigation, hasPendingDelegation]);

  const headerActions = useMemo(
    () => [
      {
        title: {key: 'PayAll.Button'},
        iconName: 'cashHand_revamp',
        onPress: handlePayAll,
      },
      {
        title: {key: 'SchedulePayment.Button'},
        iconName: 'calendarII',
        onPress: handleSchedule,
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.MUSANED_SCHEDULE_PAYMENT,
      },
      {
        title: hasPendingDelegation
          ? {key: 'neopMusaned.Pending.Header'}
          : {key: 'CreateDelegation.Button'},
        iconName: hasPendingDelegation ? 'RevampBell' : 'userAdd_revamp',
        onPress: handleDelegation,
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.MUSANED_DELEGATION,
      },
      {
        title: {key: 'TransactionsHistory.Button'},
        iconName: 'BillIssue',
        onPress: handleHistory,
      },
    ],
    [
      handlePayAll,
      handleSchedule,
      handleHistory,
      handleDelegation,
      hasPendingDelegation,
    ]
  );

  const emptyViewProps = useMemo(() => {
    if (userVerificationRequired) {
      return {
        iconName: 'musaned_info',
        titleKey: {key: 'Musaned.LList.Title'},
        subTitleKey: {key: 'Musaned.LList.Des'},
        ...(!searchTerm
          ? {
              cta: {
                label: {key: 'CallCustomerService.Button'},
                iconName: 'phone#revamp',
                type: 'secondary_default' as const,
                onPress: callCustomerCare,
              },
            }
          : {}),
      };
    }
    return {
      iconName: 'Avatar',
      titleKey: {key: 'neoMusaned.EmptyEmp.Title'},
      subTitleKey: {key: 'neoMusaned.EmptyEmp.Description1'},
    };
  }, [userVerificationRequired, searchTerm, callCustomerCare]);

  const errorViewProps = useMemo(() => {
    return {
      iconName: 'Warning',
      titleLabel: {key: 'neopMusaned.Technical.Title'},
      subTitleLabel: {key: 'neopMusaned.Technical.Description'},
      cta: {
        iconName: 'reloadArrow',
        label: {key: 'General.Retry'},
        onPress: () => setVersion(new Date().toString()),
      },
    };
  }, []);

  const adBannerProps = useMemo(
    () => ({
      screenName: 'MusandCardsBanner',
      limit: 10,
      marginSize: 32,
      position: 'bottom',
    }),
    []
  );
  return {
    fetchData,
    emptyViewProps,
    errorViewProps,
    totalItems: count,
    version,
    headerActions,
    handlePress,
    adBannerProps,
    groupingFunction,
    canShowFrequentBeneficiary: false,
  };
}
