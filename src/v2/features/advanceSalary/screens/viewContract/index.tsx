import React from 'react';
import Screen from 'src/v2/components/templates/screens/screen';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import useController from './controller';
import View from 'src/v2/components/atoms/view';
import ViewPDF from 'src/container/dashboard/viewPdf';
import languageUtil from 'src/util/languageUtil';
import {useRoute} from '@react-navigation/native';

const AdvanceSalaryViewContract: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {pdfUri, fileName, loading, isError, onBackPress, onRetry, setIsError} =
    useController();
  const route = useRoute<any>();
  const item = route?.params?.item || {};

  const headerLabel =
    languageUtil.GetVariableTranslation({
      en: item?.documentNameEnglish,
      ar: item?.documentNameArabic,
    }) ||
    item?.documentName ||
    fileName ||
    '';

  return (
    <Screen
      headerProps={{headerLabel, closeIndicator: 'POP'}}
      disableHorizontalPadding>
      <View style={viewStyle.container}>
        <ViewPDF
          loading={loading}
          isError={isError}
          pdfUri={pdfUri}
          onSetError={setIsError}
          fileName={fileName}
          onPressHome={onBackPress}
          onPressRetry={onRetry}
        />
      </View>
    </Screen>
  );
};

export default React.memo(AdvanceSalaryViewContract);
