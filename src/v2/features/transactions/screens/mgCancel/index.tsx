import React from 'react';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
import ScreenWithRadioGroup from 'src/v2/components/templates/screens/screenWithRadioGroup';
import {Util} from 'urpay/utils';
import useController from './useController';

const MoneygramCancel = () => {
  const {handleSubmit, loading} = useController();

  // Prepare radio group options
  const radioOptions = React.useMemo(() => {
    return Util.Constants.MONEY_GRAM_CANCEL_REASON.map((option: any) => ({
      value: option.value,
      label: option.label as LabelTranslationType,
    }));
  }, []);

  // Start with no selection - user must select an option
  const [selectedReason, setSelectedReason] = React.useState('');

  // Header props
  const headerProps = React.useMemo(
    () => ({
      closeIndicator: 'POP' as const,
      headerLabel: {key: 'InTransfer.CancelTra2.Header'},
      subTitleLabel: {key: 'InTransfer.CancelTra2.Section'},
    }),
    []
  );

  // Footer props
  const footerProps = React.useMemo(
    () => ({
      primaryButton: {
        label: {key: 'Confirm.Button'},
        onPress: () => handleSubmit({reason: selectedReason}),
        disabled: !selectedReason || selectedReason.trim() === '' || loading,
        loading: loading,
      },
    }),
    [handleSubmit, selectedReason, loading]
  );

  // Handle value change
  const handleValueChange = React.useCallback((value: string) => {
    setSelectedReason(value);
  }, []);

  return (
    <ScreenWithRadioGroup
      radioGroupProps={{
        options: radioOptions,
        onValueChange: handleValueChange,
        value: selectedReason,
        size: 'large',
        showSelectionBackground: true,
        withRadius: true,
        radioPosition: 'end',
        skeleton: false,
      }}
      headerProps={headerProps}
      footerProps={footerProps}
    />
  );
};

export default React.memo(MoneygramCancel);
