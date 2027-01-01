import React from 'react';
import useController from './controller';
import ScreenWithSectionList from 'src/v2/components/templates/screens/screenWithSectionList';
import {Section} from 'src/v2/components/organisms/screenSectionList';
import {LaborInfoListType} from '../../apis/types';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import {AppStylesV2} from 'src/AppV2.style';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import CellView from 'src/v2/components/molecules/cellView';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';

const ScheduleEmployeesList = () => {
  const {navigation, fetchData, groupingFunction, version} = useController();

  const viewStyle = useStyle(styles);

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
        }}
        onPress={() => {
          navigation.navigate(PRV_Routes.MUSAND.SCHEDULED_EMPLOYEE_SALARY, {
            details: item,
          });
        }}
      />
      // </View>
    );
  };

  return (
    <ScreenWithSectionList<LaborInfoListType>
      headerProps={{
        headerLabel: {key: 'neoC&P.SchedP.Title1'},
        subTitleLabel: {key: 'neoC&P.SchedP.Des1'},
        closeIndicator: 'POP',
      }}
      // renderSectionHeader={renderSectionHeader}
      fetchData={fetchData}
      groupingFunction={groupingFunction}
      renderItem={renderItem}
      emptyViewProps={{
        iconName: 'Avatar',
        titleKey: {key: 'neoMusaned.EmptyEmp.Title'},
        subTitleKey: {key: 'neoMusaned.EmptyEmp.Description1'},
      }}
      errorViewProps={{
        iconName: 'Schedule#revamp',
        titleLabel: {key: 'neopMusaned.EmptySch.Title'},
        subTitleLabel: {key: 'neopMusaned.EmptySch.Description'},
      }}
      version={version}></ScreenWithSectionList>
  );
};

export default ScheduleEmployeesList;
