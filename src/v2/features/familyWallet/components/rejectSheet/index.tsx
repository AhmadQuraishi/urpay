import React, {useMemo} from 'react';
import {View, StyleSheet} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import {BottomSheet} from 'src/v2/components/organisms/bottomSheet';
import FormBuilder from 'src/v2/components/organisms/formBuilder';
import ScreenFooter from 'src/v2/components/molecules/screenFooter';
import {FamilyRequestItem} from '../../api/familyRequests/types';
import useRejectSheetController from './controller';

interface RejectSheetProps {
  selectedItem: FamilyRequestItem | null;
  onConfirmReject: (reasonCode: string, reason?: string) => Promise<void>;
}

export interface RejectSheetRef {
  open: () => void;
  close: () => void;
}

const rejectSheetStyles = (AppStylesV2: any) =>
  StyleSheet.create({
    content: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
  });

const RejectSheet = React.forwardRef<RejectSheetRef, RejectSheetProps>(
  ({selectedItem, onConfirmReject}, ref) => {
    const viewStyles = useStyle(rejectSheetStyles);

    const {
      bottomSheetRef,
      formRef,
      isFormValid,
      setIsFormValid,
      submitting,
      formConfig,
      initialValues,
      handleSubmit,
      handleCancel,
      submitForm,
      open,
      close,
    } = useRejectSheetController({selectedItem, onConfirmReject});

    React.useImperativeHandle(ref, () => ({open, close}));

    const footerComponent = useMemo(
      () => (
        <ScreenFooter
          horizontal
          secondaryButton={{
            label: {key: 'Back.Button'},
            onPress: handleCancel,
          }}
          primaryButton={{
            label: {key: 'Reject.Button'},
            onPress: submitForm,
            disabled: !isFormValid,
            loading: submitting,
          }}
        />
      ),
      [handleCancel, isFormValid, submitting, submitForm],
    );

    return (
      <BottomSheet
        ref={bottomSheetRef}
        sheetSize="L"
        title={{key: 'FWRevamp.Reject.Title'}}
        subtitle={{key: 'FWRevamp.Reject.Description'}}
        avoidKeyboard
        scrollEnabled
        footerComponent={footerComponent}>
        <View style={viewStyles.content}>
          <FormBuilder
            ref={formRef}
            config={formConfig}
            onSubmit={handleSubmit}
            onValidityChange={setIsFormValid}
            initialValues={initialValues}
          />
        </View>
      </BottomSheet>
    );
  },
);

RejectSheet.displayName = 'RejectSheet';

export default RejectSheet;
