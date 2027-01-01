import React, {useMemo, useRef} from 'react';
import View from 'src/v2/components/atoms/view';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import Text from 'src/v2/components/atoms/text';
import FormBuilder, {
  IFormBuilderRef,
} from 'src/v2/components/organisms/formBuilder';
import useController from './useController';
import {getMonthDifference} from 'src/v2/features/musand/utils/utils';
import {BUTTON_TYPES} from 'src/v2/components/atoms/button/constants';
import CellView from 'src/v2/components/molecules/cellView';
import ChoiceBar from 'src/v2/components/organisms/choiceBar';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import {SalaryType} from 'src/v2/features/musand/constants';
import ConfirmSheet from 'src/v2/components/templates/sheets/confirmSheet';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

export type SalaryChipType = (typeof SalaryType)[keyof typeof SalaryType];

const ScheduleSalary = () => {
  const {
    ctx,
    paymentAmount,
    errorSheetRef,
    selectedChip,
    initialValues,
    formConfig,
    chipsList,
    handleChipPress,
    onSubmit,
    handleEditPress,
    isSimilarPayment,
    initialIndex,
    loading,
  } = useController();

  const viewStyle = useStyle(styles);

  const formRef = useRef<IFormBuilderRef>(null);

  const renderContent = useMemo(() => {
    return (
      <FormBuilder
        key={selectedChip}
        ref={formRef}
        config={formConfig}
        onSubmit={onSubmit}
        initialValues={initialValues}
        computedFields={[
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
        headerLabel: {key: 'neoC&P.SchedP.Title1'},
        subTitleLabel: {key: 'neoC&P.SchedP.Des1'},
        closeIndicator: 'BOTH',
      }}
      footerProps={{
        primaryButton: {
          label: {key: 'General.Next'},
          onPress: () => formRef.current?.submitForm(),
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
            id: 'edit-schedule-0',
            iconName: 'OutlinedEditPen',
            type: BUTTON_TYPES.TERTIARY_DEFAULT,
            iconFill: viewStyle.iconColor,
            onPress: handleEditPress,
          }}
          cellViewStyle={viewStyle.profileBadge}
        />
        <Text label={{key: 'neoMusaned.Type.Section'}} weight="bold" />
        <ChoiceBar
          chipsList={chipsList}
          onPress={handleChipPress}
          initialIndex={initialIndex}
          style={viewStyle.choiceBar}
        />
        {renderContent}
        <ConfirmSheet
          ref={errorSheetRef}
          onConfirm={() => errorSheetRef?.current?.close()}
          iconName="MoneyClose"
          iconFill={viewStyle.iconColor}
          iconWidth={40}
          iconHeight={32}
          titleLabel={{
            key: isSimilarPayment
              ? 'neopMusaned.Similar.Title'
              : 'neoMusaned.NoBalance.Title',
          }}
          descriptionLabel={{
            key: isSimilarPayment
              ? 'neopMusaned.Similar.Description'
              : 'neoMusaned.NoBalance.Description1',
          }}
          confirmButtonLabel={{key: 'TryAgain.Button'}}
          cancelButtonLabel={{key: 'NoThanks.Button'}}
        />
      </View>
    </ScreenWithScroll>
  );
};

export default ScheduleSalary;
