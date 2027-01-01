import React, { useMemo, useRef } from "react";
import { useStyle } from "src/Theme/useStyle";
import ScreenWithScroll from "src/v2/components/templates/screens/screenWithScroll";
import CardDetails from "src/v2/components/organisms/cardDetails";
import { CellType } from "src/v2/components/organisms/cardDetails/constants";
import View from "src/v2/components/atoms/view";
import styles from "./styles";
import useController from "./controller";
import ContactListSheet, { IContactListSheetRef } from "src/v2/components/templates/sheets/contactListSheet";
import InsufficientBalanceModal from "src/v2/components/templates/sheets/InsufficientBalanceModal";

const TelecomLocalConfirmation: React.FC = () => {
  const viewStyle = useStyle(styles);
  const contactListSheetRef = useRef<IContactListSheetRef>(null);
  const {
    isSubmitting,
    isError,
    insufficientBalanceModalRef,
    amountDetails,
    contactDetails,
    providerDetails,
    handleConfirm,
    showContactCard,
    provider,
    product,
    onSelectContact,
  } = useController(contactListSheetRef);

  const headerProps = useMemo(
    () => ({
      headerLabel: { key: 'neoC&P.AAmCC.Title1' },
      closeIndicator: 'POP' as const,
    }),
    []
  );

  const footerProps = useMemo(
    () => ({
      primaryButton: {
        label: { key: 'Confirm.Button' },
        onPress: handleConfirm,
        disabled: isError,
        loading: isSubmitting,
      },
    }),
    [isError, isSubmitting, handleConfirm]
  );

  return (
    <ScreenWithScroll headerProps={headerProps} footerProps={footerProps}>
      <View style={viewStyle.container}>
        <CardDetails
          header={{ label: { key: 'neoC&P.MobilyConf.Des1' } }}
          data={amountDetails}
          cellType={CellType.KEY_VAL_CELL_VIEW}
        />

        {showContactCard && (
          <CardDetails
            header={{ label: { key: 'neoC&P.MobilyConf.Section3' } }}
            data={contactDetails}
            cellType={CellType.CELL_VIEW}
            style={viewStyle.card}
          />
        )}

        <CardDetails
          header={{ label: { key: 'neoC&P.MobilyConf.Section2' } }}
          data={providerDetails}
          cellType={CellType.KEY_VAL_CELL_VIEW}
          style={viewStyle.card}
        />
      </View>
      <ContactListSheet
        ref={contactListSheetRef}
        onContactSelect={onSelectContact}
        providerId={String(provider?.id || '')}
        transactionRequestType={product?.transactionRequestType}
      />
      <InsufficientBalanceModal ref={insufficientBalanceModalRef} />
    </ScreenWithScroll>
  );
};

export default React.memo(TelecomLocalConfirmation);

