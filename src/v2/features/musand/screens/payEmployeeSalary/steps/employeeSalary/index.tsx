import React, {useMemo, useRef} from 'react';
import View from 'src/v2/components/atoms/view';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import Text from 'src/v2/components/atoms/text';
import FormBuilder, {
  IFormBuilderRef,
} from 'src/v2/components/organisms/formBuilder';
import useController from './useController';
import {
  getMonthDifference,
  parseAmount,
} from 'src/v2/features/musand/utils/utils';
import {BUTTON_TYPES} from 'src/v2/components/atoms/button/constants';
import CellView from 'src/v2/components/molecules/cellView';
import ChoiceBar from 'src/v2/components/organisms/choiceBar';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import {SalaryType} from 'src/v2/features/musand/constants';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

export type SalaryChipType = (typeof SalaryType)[keyof typeof SalaryType];

const EmployeeSalary = () => {
  const {
    ctx,
    initialIndex,
    paymentAmount,
    selectedChip,
    initialValues,
    formConfig,
    chipsList,
    handleChipPress,
    onSubmit,
    handleEditPress,
    loading,
  } = useController();
  const viewStyle = useStyle(styles);

  const formRef = useRef<IFormBuilderRef>(null);

  const renderContent = useMemo(() => {
    return (
      <FormBuilder
        ref={formRef}
        config={formConfig}
        onSubmit={onSubmit}
        initialValues={initialValues}
        computedFields={[
          {
            watchFields: ['advancedSalaryAmount', 'advancedNumberOfMonths'],
            compute: (values) => {
              const amount = parseAmount(values.advancedSalaryAmount);
              const months = values.advancedNumberOfMonths || 0;
              return {
                advancedSalaryAmountAfter: (amount * months).toLocaleString(),
              };
            },
          },
          {
            watchFields: ['date'],
            compute: (values) => {
              const start = values?.date?.startDate;
              const end = values?.date?.endDate;
              const diffInMonths = getMonthDifference(end, start);
              return {
                numberOfMonths: diffInMonths.toLocaleString(),
              };
            },
          },
        ]}
      />
    );
  }, [selectedChip]);

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {key: 'neoMusaned.Type.Title'},
        subTitleLabel: {key: 'neoMusaned.Type.Description'},
        closeIndicator: 'POP',
      }}
      footerProps={{
        primaryButton: {
          label: {key: 'General.Next'},
          onPress: () => formRef.current?.submitForm(),
          amount: {
            value: paymentAmount,
            hideAmount: true,
          },
          loading,
        },
      }}>
      <View>
        <CellView
          id={ctx?.item.laborID.toString() || ''}
          avatar={{
            imageName: ctx?.item?.image || '',
            badgeIconName: 'UrpayBadge',
            text: ctx?.item?.laborName || '',
          }}
          title={ctx?.item?.laborName || ''}
          subtitle={ctx?.item?.occupationNameEn || ''}
          button={{
            id: `edit-${ctx?.item.laborID}`,
            iconName: 'OutlinedEditPen',
            type: BUTTON_TYPES.TERTIARY_DEFAULT,
            iconFill: viewStyle.editIconColor,
            onPress: handleEditPress,
          }}
          cellViewStyle={viewStyle.profileBadge}
        />
        <Text
          label={{key: 'neoMusaned.Type.Section'}}
          weight="bold"
          style={viewStyle.subTitle}
        />
        <ChoiceBar
          chipsList={chipsList}
          onPress={handleChipPress}
          initialIndex={initialIndex}
        />
        {renderContent}
      </View>
    </ScreenWithScroll>
  );
};

export default EmployeeSalary;
