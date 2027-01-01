import * as React from 'react';
import View from 'src/v2/components/atoms/view';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import Title from 'src/v2/components/atoms/title';
import Button from 'src/v2/components/atoms/button';
import {
  BUTTON_TYPES,
  BUTTON_APPEARANCE,
} from 'src/v2/components/atoms/button/constants';
import CheckBoxCell from 'src/v2/components/molecules/checkBoxCell';
import InputField from 'src/v2/components/atoms/inputField';
import CustomDatePicker from 'src/v2/components/molecules/customDatePicker';
import {DatePickerMode} from 'src/v2/components/molecules/customDatePicker/flexiblePicker/utils/enum';
import {useStyle} from 'src/Theme/useStyle';
import {useController} from './controller';
import styles from './styles';

const ConsentsFilterScreen: React.FC = () => {
  const {
    fromDateValue,
    toDateValue,
    statusCheckboxData,
    selectedProvider,
    showProviderClear,
    handleFromChange,
    handleToChange,
    handleProviderSearchChange,
    handleProviderSearchClear,
    handleCancelFilters,
    isApplyDisabled,
    handleClose,
    handleApply,
  } = useController();
  const viewStyle = useStyle(styles);

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {key: 'neopWallet&Vas.CreateFilter.Header'},
        closeIndicator: 'POP',
        rightComponent: (
          <Button
            type={BUTTON_TYPES.TEXT_ACTION}
            appearance={BUTTON_APPEARANCE.SMALL}
            label={{key: 'Cancel.Button'}}
            onPress={handleCancelFilters}
          />
        ),
      }}
      footerProps={{
        horizontal: true,
        secondaryButton: {
          label: {key: 'Close.Button'},
          onPress: handleClose,
        },
        primaryButton: {
          label: {key: 'Apply.Button'},
          onPress: handleApply,
          disabled: isApplyDisabled,
        },
      }}>
      <View style={viewStyle.section}>
        <Title
          textSize="M"
          weight="bold"
          label={{key: 'neopWallet&Vas.CreateFilter.Section1'}}
          style={viewStyle.sectionTitle}
        />
        <View style={viewStyle.dateRow}>
          <View style={viewStyle.dateField}>
            <CustomDatePicker
              label={{key: 'OpenBanking.Filter.Label1'}}
              mode={DatePickerMode.DAY_MONTH_YEAR}
              withRange={false}
              isHijri={false}
              onChange={handleFromChange}
              initialDate={fromDateValue}
            />
          </View>
          <View style={viewStyle.dateField}>
            <CustomDatePicker
              label={{key: 'OpenBanking.Filter.Label2'}}
              mode={DatePickerMode.DAY_MONTH_YEAR}
              withRange={false}
              isHijri={false}
              onChange={handleToChange}
              initialDate={toDateValue}
              initialStartDate={fromDateValue}
            />
          </View>
        </View>
      </View>

      <View style={viewStyle.section}>
        <Title
          textSize="M"
          weight="bold"
          label={{key: 'neopWallet&Vas.CreateFilter.Section2'}}
          style={viewStyle.sectionTitle}
        />
        <View style={viewStyle.statusList}>
          {statusCheckboxData.map((item) => (
            <CheckBoxCell
              key={item.id}
              label={item.label}
              checked={item.checked}
              selected={item.checked}
              onChange={item.onChange}
            />
          ))}
        </View>
      </View>

      <View style={viewStyle.section}>
        <Title
          textSize="M"
          weight="bold"
          label={{key: 'neopWallet&Vas.CreateFilter.Section3'}}
          style={viewStyle.sectionTitle}
        />
        {/* Controlled InputField rather than the SearchBar molecule, which owns
            its own text state and always starts empty - this keeps the typed
            provider search when the filter screen is reopened. */}
        <InputField
          startIconName="discoverNav"
          placeholder={{key: 'SearchFor.Placeholder'}}
          value={selectedProvider ?? ''}
          onTextChange={handleProviderSearchChange}
          inputHeight={48}
          withAnimation={false}
          caretHidden={false}
          endIconName={showProviderClear ? 'close' : undefined}
          onEndIconPress={handleProviderSearchClear}
        />
      </View>
    </ScreenWithScroll>
  );
};

export default React.memo(ConsentsFilterScreen);
