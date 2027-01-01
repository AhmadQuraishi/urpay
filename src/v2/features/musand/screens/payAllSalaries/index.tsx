import React from 'react';
import useController from './controller';
import ScreenWithSectionList from 'src/v2/components/templates/screens/screenWithSectionList';
import {Section} from 'src/v2/components/organisms/screenSectionList';
import {LaborInfoListType} from '../../apis/types';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import {AppStylesV2} from 'src/AppV2.style';
import CheckBoxCell from 'src/v2/components/molecules/checkBoxCell';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import CellView from 'src/v2/components/molecules/cellView';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

const PayAllSalaries = () => {
  const {
    fetchData,
    groupingFunction,
    allLaborers,
    toggleLaborSelection,
    toggleSelectAll,
    isAllSelected,
    totalAmount,
    isSelected,
    onPayPress,
    version,
  } = useController();

  const viewStyle = useStyle(styles);

  // const renderSectionHeader = (section: Section<LaborInfoListType>) => {
  //   return (
  //     <Text
  //       label={section.title ? { key: section.title } : ''}
  //       color={viewStyle.sectionHeaderColor}
  //       style={viewStyle.sectionHeader}
  //     />
  //   );
  // };

  const renderItem = (
    item: LaborInfoListType,
    index: number,
    section: Section<LaborInfoListType>
  ) => {
    const isFirst = index === 0;
    const isLast = index === section.data.length - 1;

    const containerStyle = [
      viewStyle.itemContainer,
      isFirst && {
        borderTopLeftRadius: AppStylesV2.page_padding,
        borderTopRightRadius: AppStylesV2.page_padding,
      },
      isLast && {
        borderBottomStartRadius: AppStylesV2.page_padding,
        borderBottomEndRadius: AppStylesV2.page_padding,
      },
    ];
    return (
      // <View style={containerStyle}>
      <CellView
        id={item.laborID + item.laborName}
        title={item.laborName}
        subtitle={item.occupationNameEn}
        amount={String(item?.payrollAmt)}
        avatar={{
          badgeIconName: item?.urpayUserFlag ? 'UrpayBadge' : undefined,
          text: item.laborName,
          badgeSize: 'large',
        }}
        withCheckBox
        checkBox={{
          checked: isSelected(item.laborID),
          onChange: () => toggleLaborSelection(item),
        }}
        // cellViewStyle={{}}
      />
      // </View>
    );
  };

  return (
    <ScreenWithSectionList<LaborInfoListType>
      headerProps={{
        headerLabel: {key: 'neoMusaned.PayAll.Title'},
        subTitleLabel: {key: 'neoMusaned.PayAll.Description'},
        closeIndicator: 'POP',
      }}
      fetchData={fetchData}
      groupingFunction={groupingFunction}
      footerProps={
        allLaborers?.length > 0
          ? {
              primaryButton: {
                label: {
                  key: 'Pay.Button',
                  interpolationMap: {value: totalAmount},
                },
                onPress: onPayPress,
                amount: {
                  value: totalAmount,
                },
                disabled: totalAmount <= 0,
              },
            }
          : undefined
      }
      renderItem={renderItem}
      // renderSectionHeader={renderSectionHeader}
      emptyViewProps={{
        iconName: 'Avatar',
        titleKey: {key: 'neoMusaned.EmptyEmp.Title'},
        subTitleKey: {key: 'neoMusaned.EmptyEmp.Description1'},
      }}
      errorViewProps={{
        iconName: 'twoUsersClose',
        titleLabel: {key: 'neoMusaned.EmptyEmp.Title'},
        subTitleLabel: {key: 'neoMusaned.EmptyEmp.Description1'},
      }}
      version={version}>
      {allLaborers?.length > 0 && (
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

export default PayAllSalaries;
