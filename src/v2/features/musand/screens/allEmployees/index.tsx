import React, { useMemo } from 'react';
import ScreenWithSectionList from 'src/v2/components/templates/screens/screenWithSectionList';
import { Section } from 'src/v2/components/organisms/screenSectionList';
import CellView from 'src/v2/components/molecules/cellView';
import { LaborInfoListType } from '../../apis/types';
import Text from 'src/v2/components/atoms/text';
import { AppStylesV2 } from 'src/AppV2.style';
import useController from './useController';
import { IChoiceChipProps } from 'src/v2/components/organisms/choiceBar';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import { PrivateRoutes, PrivateRoutes as PRV_Routes } from 'src/v2/routes/RoutesList';
import { EmployeeType } from '../../constants';
import { useShareInviteLink } from 'src/v2/features/musand/hooks/useShareInviteLink';
import { useInviteContext } from '../../context/inviteContext';

export type AllEmployeesChipType =
  (typeof EmployeeType)[keyof typeof EmployeeType];

const AllEmployees = ({ route }) => {
  const { chip, index } = route?.params;
  const { getInviteStatus, markInvited, refreshKey } = useInviteContext();
  const {
    fetchData,
    groupingFunction,
    handleChipPress,
    selectedChip,
    urpayUsersCount,
    nonUrpayUsersCount,
    onPayAllPress,
    totalAmount,
    version,
    navigation
  } = useController({ chip });
  const onShareClick = useShareInviteLink();

  const viewStyle = useStyle(styles);


  const renderUrpayItem = (
    item: LaborInfoListType,
    index: number,
    section: Section<LaborInfoListType>
  ) => {
    return (
      <CellView
        id={item?.laborID + item?.laborName}
        title={item?.laborName}
        subtitle={item?.occupationNameEn}
        amount={String(item?.payrollAmt)}
        avatar={{
          badgeIconName: 'UrpayBadge',
          badgeSize: 'large',
          text: item?.laborName,
        }}
        onPress={() => navigation.navigate(PRV_Routes.MUSAND.EMPLOYEE_DETAILS, {
          details: item,
        })
        }
      />
    );
  };

  const renderNonUrpayItem = (
    item: LaborInfoListType,
    index: number,
    section: Section<LaborInfoListType>
  ) => {
    const inviteStatus = getInviteStatus(item.laborID.toString());
    return (
      <CellView
        id={item?.laborID + item?.laborName}
        title={item?.laborName}
        subtitle={item?.occupationNameEn}
        avatar={{ text: item?.laborName }}
        button={{
          label: { key: inviteStatus.invited ? 'Invited.Status' : 'Invite.Button' },
          type: inviteStatus.invited ? 'secondary_disabled' : 'secondary_default',
          appearance: 'button_small',
          disabled: inviteStatus.invited && !inviteStatus.canInviteAgain,
          onPress: () => {
            if (inviteStatus.canInviteAgain) {
              onShareClick();
              markInvited(item.laborID);
            }
          }
        }}
      />
    );
  };

  const chipsList: IChoiceChipProps<any>[] = useMemo(
    () => [
      {
        label: { key: 'UrpayUser.Tab', interpolationMap: { value: urpayUsersCount } },
        payload: EmployeeType.URPAY,
      },
      {
        label: { key: 'NonUrpayUser.Tab', interpolationMap: { value: nonUrpayUsersCount } },
        payload: EmployeeType.NON_URPAY,
      },
    ],
    [viewStyle, urpayUsersCount, nonUrpayUsersCount]
  );

  return (
    <ScreenWithSectionList<LaborInfoListType>
      headerProps={{
        headerLabel: { key: 'neoMusaned.Employees.Title' },
        subTitleLabel: { key: 'neoMusaned.Employees.Description' },
        closeIndicator: 'POP',
      }}
      filterProps={{
        chipsList,
        initialIndex: index,
        onPress: handleChipPress,
      }}
      fetchData={fetchData}
      groupingFunction={groupingFunction}
      footerProps={selectedChip === EmployeeType.URPAY
        ? {
          primaryButton: {
            label: { key: 'neoMusaned.PayAll.Title' },
            onPress: onPayAllPress,
            amount: {
              value: totalAmount,
              hideAmount: true,
            }
          },
        }
        : undefined}
      renderItem={selectedChip === EmployeeType.URPAY
        ? renderUrpayItem
        : renderNonUrpayItem}
      emptyViewProps={{
        subTitleKey: { key: 'neoMusaned.Employees.EmptyMessage' },
      }}
      errorViewProps={{
        subTitleLabel: { key: 'neoMusaned.Employees.ErrorMessage' },
      }}
      version={version}
      skeletonNumber={2}
    />
  );
};

export default AllEmployees;
