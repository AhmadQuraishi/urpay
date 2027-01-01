import React, {useMemo, useRef} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import View from 'src/v2/components/atoms/view';
import styles from './styles';
import useController from './controller';
import InsufficientBalanceModal from 'src/v2/components/templates/sheets/InsufficientBalanceModal';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';

const ConfirmationScreen: React.FC = () => {
  const viewStyle = useStyle(styles);
  const modalRef = useRef<BottomSheetRef>(null);

  const {
    isSubmitting,
    isError,
    isLoading,
    amountDetails,
    contactDetails,
    packageDetails,
    handleConfirm,
    showContactCard,
  } = useController(modalRef);

  const headerProps = useMemo(
    () => ({
      headerLabel: {key: 'Confirmation.Heade'},
      closeIndicator: 'POP' as const,
    }),
    [],
  );

  const footerProps = useMemo(
    () => ({
      primaryButton: {
        label: {key: 'general.confirm'},
        onPress: handleConfirm,
        disabled: isError || isLoading,
        loading: isSubmitting,
      },
    }),
    [isError, isSubmitting, isLoading, handleConfirm],
  );

  return (
    <>
      <ScreenWithScroll headerProps={headerProps} footerProps={footerProps}>
        <View style={viewStyle.container}>
          {/* Card 1: Amount Details */}
          <CardDetails
            header={{label: {key: 'neoC&P.MobilyConf.Des1'}}}
            data={amountDetails}
            cellType={CellType.KEY_VAL_CELL_VIEW}
            style={viewStyle.card}
            skeleton={isLoading}
          />

          {/* Card 2: Contact Details (conditional) */}
          {showContactCard && (
            <CardDetails
              header={{label: {key: 'neoC&P.MobilyConf.Section3'}}}
              data={contactDetails}
              cellType={CellType.CELL_VIEW}
              style={viewStyle.card}
            />
          )}

          {/* Card 3: Package Details */}
          <CardDetails
            header={{label: {key: 'neoC&P.MobilyConf.Section2'}}}
            data={packageDetails}
            cellType={CellType.KEY_VAL_CELL_VIEW}
            style={viewStyle.card}
            skeleton={isLoading}
          />
        </View>
      </ScreenWithScroll>
      <InsufficientBalanceModal ref={modalRef} />
    </>
  );
};

export default React.memo(ConfirmationScreen);

