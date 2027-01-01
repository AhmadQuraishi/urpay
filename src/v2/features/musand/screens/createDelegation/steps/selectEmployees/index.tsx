import React from 'react';
import ScreenWithSectionList from 'src/v2/components/templates/screens/screenWithSectionList';
import {Section} from 'src/v2/components/organisms/screenSectionList';
import CellView from 'src/v2/components/molecules/cellView';
import CheckBoxCell from 'src/v2/components/molecules/checkBoxCell';
import {DelegationEmployee} from '../../index';
import {TOTAL_STEPS} from '../../constants';
import useController from './useController';

const SelectEmployees = () => {
  const {
    fetchData,
    groupingFunction,
    allEmployees,
    isSelected,
    isAllSelected,
    toggleEmployee,
    toggleSelectAll,
    onNext,
    nextDisabled,
    selectedCount,
  } = useController();

  const renderItem = (
    item: DelegationEmployee,
    _index: number,
    _section: Section<DelegationEmployee>
  ) => (
    <CellView
      id={item.id}
      title={item.laborName || ''}
      subtitle={item.occupationNameEn || ''}
      amount={String(item.payrollAmt ?? 0)}
      avatar={{
        imageName: item.image || '',
        badgeIconName: item.urpayUserFlag ? 'UrpayBadge' : undefined,
        text: item.laborName || '',
        size: 'small',
      }}
      withCheckBox
      checkBox={{
        checked: isSelected(item.id),
        onChange: () => toggleEmployee(item),
      }}
    />
  );

  return (
    <ScreenWithSectionList<DelegationEmployee>
      headerProps={{
        headerLabel: {key: 'neopMusaned.SalaryDelegate.Header'},
        subTitleLabel: {key: 'neopMusaned.SalaryDelegate.Section'},
        closeIndicator: 'POP',
        stepsProps: {steps: TOTAL_STEPS, currentStep: 1},
      }}
      footerProps={{
        primaryButton: {
          label: {
            key: 'Next.Button',
            interpolationMap: {value: selectedCount || ''},
          },
          onPress: onNext,
          disabled: nextDisabled,
        },
      }}
      fetchData={fetchData}
      groupingFunction={groupingFunction}
      renderItem={renderItem}
      emptyViewProps={{
        iconName: 'Avatar',
        titleKey: {key: 'neoMusaned.EmptyEmp.Title'},
        subTitleKey: {key: 'neoMusaned.EmptyEmp.Description1'},
      }}
      errorViewProps={{
        iconName: 'twoUsersClose',
        titleLabel: {key: 'neoMusaned.EmptyEmp.Title'},
        subTitleLabel: {key: 'neoMusaned.EmptyEmp.Description1'},
      }}>
      {allEmployees.length > 0 && (
        <CheckBoxCell
          label={{
            key: isAllSelected ? 'DeselectAll.Toggle' : 'SelectAll.Toggle',
          }}
          checked={isAllSelected}
          onChange={toggleSelectAll}
        />
      )}
    </ScreenWithSectionList>
  );
};

export default SelectEmployees;
