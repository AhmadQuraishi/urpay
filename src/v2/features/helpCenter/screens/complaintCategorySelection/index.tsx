import React from 'react';
import { useTranslation } from 'react-i18next';
import ScreenWithRadioGroup from 'src/v2/components/templates/screens/screenWithRadioGroup';
import { IScreenHeaderProps } from 'src/v2/components/molecules/screenHeader';
import useController from './controller';

const ComplaintCategorySelection: React.FC = () => {
    const { t } = useTranslation();
    const {
        loading,
        radioOptions,
        selectedValue,
        handleValueChange,
        handleCategoryConfirm,
        handleBack,
        isNextDisabled,
    } = useController();

    const headerProps: IScreenHeaderProps = {
        headerLabel: { key: 'neopHelp&Support.IssueType.Header' },
        closeIndicator: 'POP',
    };

    return (
        <ScreenWithRadioGroup
            headerProps={headerProps}
            screenLoader={loading}
            footerProps={{
                primaryButton: {
                    label: t('General.Next'),
                    onPress: handleCategoryConfirm,
                    disabled: isNextDisabled,
                },
            }}
            radioGroupProps={{
                options: radioOptions,
                value: selectedValue,
                onValueChange: handleValueChange,
                radioPosition: 'end',
                showSelectionBackground: true,
                withRadius: true,
                withBorder: true,
            }}
        />
    );
};

export default ComplaintCategorySelection;
