import * as React from 'react';
import { LabelTranslationType } from 'src/v2/components/atoms/text';
import { useController } from './useController';
import { useStyle } from 'src/Theme/useStyle';
import { IScreenHeaderProps } from 'src/v2/components/molecules/screenHeader';
import ScreenWithRadioGroup from 'src/v2/components/templates/screens/screenWithRadioGroup';
import { style } from './styles';

const Language: React.FC = () => {
  const styles = useStyle(style);
  const {
    radioOptions,
    loading,
    handleValueChange,
    applicationLanguage,
    userConsumerId,
    changeLanguage,
    canSave,
    firstTimeOpen,
  } = useController();

  // Header props
  const headerProps: IScreenHeaderProps = React.useMemo(
    () => ({
      closeIndicator: 'POP',
      headerLabel: { key: 'Dashboard.Language.Header' },
      subTitleLabel: { key: 'neopRegistration.Language.Description' },
    }),
    [userConsumerId, firstTimeOpen]
  );

  // Footer props
  const footerProps = React.useMemo(
    () => ({
      primaryButton: {
        label: {
          key: firstTimeOpen ? 'General.Next' : 'Save.Button',
        },
        onPress: changeLanguage,
        loading: loading,
        disabled: !canSave,
      },
    }),
    [changeLanguage, loading, canSave, firstTimeOpen]
  );

  return (
    <ScreenWithRadioGroup
      radioGroupProps={{
        options: radioOptions,
        onValueChange: handleValueChange,
        value: applicationLanguage?.code.toString(),
        size: 'large',
        showSelectionBackground: true,
        withRadius: true,
        radioPosition: 'end',
        skeleton: false,
      }}
      headerProps={headerProps}
      footerProps={footerProps}
      style={styles.content}
    />
  );
};

export { Language };
