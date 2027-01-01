import React, { forwardRef, memo, useMemo } from 'react';
import { ScrollView, View } from 'react-native';

import Button from 'src/v2/components/atoms/button';
import { PageSpace } from 'src/v2/components/molecules/pageSpace';
import ScreenHeader from 'src/v2/components/molecules/screenHeader';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import { CellType } from 'src/v2/components/organisms/cardDetails/constants';
import { RadioGroup } from 'src/v2/components/organisms/radioGroup';

import { useStyle } from 'src/Theme/useStyle';

import styles from './styles';
import { useFiltersController } from './useController';
import { Util } from 'src/util';
import { usePaymentsContext } from 'src/v2/features/sadad/screens/payments/context';
import Sheet from 'src/v2/components/templates/sheets/sheet';

type Props = {};

export interface FiltersRef {
  close: () => void;
  open: () => void;
}

const { height } = Util.Functions.GetDeviceDimensions();

const Filters = forwardRef<FiltersRef, Props>((_, ref) => {
  const style = useStyle(styles);

  const {
    sortOptions,
    services,
    sort,
    filters,
    isBottomActive,
    setSort,
    setFilters,
    onApply,
    onReset,
    onClose,
    modalRef,
    detailsRef,
  } = useFiltersController(ref);

  const context = usePaymentsContext();

  const isDisabled = !(sort || filters?.length);

  const footerComponent = useMemo(
    () => (
      <View style={style.container}>
        {!isDisabled && (
          <Button
            disabled={isDisabled}
            type="secondary_default"
            appearance="button_large"
            label={{ key: 'ClearFilter.Button' }}
            onPress={onReset}
          />
        )}
        <Button
          type="primary_default"
          appearance="button_large"
          label={{ key: 'Apply.Button' }}
          onPress={onApply}
          disabled={!isBottomActive}
        />
      </View>
    ),
    [isDisabled, onApply, onReset, style, isBottomActive]
  );

  const leftComponent = (
    <Button
      type="icon_secondary"
      appearance="button_large"
      iconName="RevampClose2"
      style={style.headerBtn}
      onPress={onClose}
    />
  );

  return (
    <>
      <Sheet
        ref={modalRef}
        panGestureEnabled={false}
        closeClickOutSide={false}
        footerComponent={footerComponent}
        screenProps={{
          headerProps: {
            closeIndicator: 'CUSTOM',
            leftComponent: leftComponent,
            headerLabel: { key: 'neoC&P.FilterBy.Title1' },
            subTitleLabel: { key: 'neoC&P.FilterBy.Des1' },
          },
        }}
      >
        <View style={{ height: height * 0.7 }}>
          <ScrollView
            bounces={false}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={style.list}
            scrollIndicatorInsets={{ right: 0 }}
          >
            <RadioGroup
              withRadius
              withBorder
              value={sort}
              options={sortOptions}
              onValueChange={setSort}
              showSelectionBackground
            />
            <PageSpace size={24} />
            <ScreenHeader
              style={style.section}
              closeIndicator={'NONE'}
              subTitleLabel={{ key: 'neoC&P.FilterBy.Des2' }}
              headerLabel={{ key: 'neoC&P.FilterBy.Section2' }}
            />
            <PageSpace />
            <CardDetails
              initialSelected={context.filters}
              ref={detailsRef}
              onSelectionChange={setFilters}
              withCard={false}
              itemType={'bordered-secondary'}
              data={services}
              withCheckBox
              cellType={CellType.CELL_VIEW}
            />
            <PageSpace />
          </ScrollView>
        </View>
      </Sheet>
    </>
  );
});

export default memo(Filters);
