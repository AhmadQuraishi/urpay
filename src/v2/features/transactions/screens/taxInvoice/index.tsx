import React from 'react';
import {View} from 'react-native';
import Screen from 'src/v2/components/templates/screens/screen';
import ViewPDF from 'src/container/dashboard/viewPdf';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

const TaxInvoice: React.FC = () => {
  const {pdfUri, fileName, loading, isError, onCrossPress, setIsError} =
    useController();
  const viewStyle = useStyle(styles);

  return (
    <Screen
      headerProps={{
        headerLabel: {key: 'Zatca.Duration.Header'},
        closeIndicator: 'POP',
      }}
      disableBottomPadding
      disableHorizontalPadding>
      <View style={viewStyle.container}>
        <ViewPDF
          loading={loading}
          isError={isError}
          pdfUri={pdfUri}
          onSetError={setIsError}
          fileName={fileName}
          onPressHome={onCrossPress}
        />
      </View>
    </Screen>
  );
};

export default React.memo(TaxInvoice);
