import React, {forwardRef, useMemo} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import Sheet from 'src/v2/components/templates/sheets/sheet';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import useController, {TransactionDetails} from './controller';

interface AddExpenseModalProps {
  transactionDetails?: TransactionDetails;
  onSuccess?: () => void;
}

const AddExpenseModal = forwardRef<BottomSheetRef, AddExpenseModalProps>(
  (props, ref) => {
    const {
      modalRef,
      snapPoint,
      parsedAmount,
      transactionDetails,
      handleAddExpense,
      handleCancel,
    } = useController(props, ref);

    const viewStyle = useStyle(styles);

    const footer = useMemo(
      () => (
        <View style={viewStyle.footerContainer}>
          <Button
            style={viewStyle.footerButton}
            label={{key: 'Cancel.Button'}}
            appearance="button_large"
            type="secondary_default"
            onPress={handleCancel}
          />
          <Button
            style={viewStyle.footerButton}
            label={{key: 'Next.Button'}}
            appearance="button_large"
            type="primary_default"
            onPress={handleAddExpense}
          />
        </View>
      ),
      [
        handleCancel,
        handleAddExpense,
        viewStyle.footerButton,
        viewStyle.footerContainer,
      ]
    );

    return (
      <Sheet
        ref={modalRef}
        snapPoint={snapPoint}
        closeClickOutSide={true}
        panGestureEnabled={true}
        footerComponent={footer}>
        <View style={viewStyle.container}>
          <Text
            weight="regular"
            align="center"
            style={viewStyle.title}
            textSize="XXL"
            label={{key: 'expenses.splitExpense'}}
          />

          <Text
            weight="regular"
            align="center"
            style={viewStyle.subtitle}
            textSize="S"
            label={{key: 'expenses.splitExpenseDescription'}}
          />

          {parsedAmount > 0 && (
            <View style={viewStyle.infoRow}>
              <Text
                weight="regular"
                textSize="S"
                label={{key: 'expenses.amount'}}
              />
              <Text
                weight="bold"
                textSize="L"
                style={viewStyle.amountText}
                label={`${parsedAmount} SAR`}
              />
            </View>
          )}

          {transactionDetails?.merchantName ? (
            <View style={viewStyle.infoRow}>
              <Text
                weight="regular"
                textSize="S"
                label={{key: 'expenses.merchantName'}}
              />
              <Text
                weight="regular"
                textSize="M"
                label={transactionDetails.merchantName}
              />
            </View>
          ) : null}
        </View>
      </Sheet>
    );
  }
);

AddExpenseModal.displayName = 'AddExpenseModal';

export default React.memo(AddExpenseModal);
