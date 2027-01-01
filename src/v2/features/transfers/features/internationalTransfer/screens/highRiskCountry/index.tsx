import React from 'react';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';
import { useController } from './useController';

const HighRiskCountry = () => {
    const { formConfig, handleSubmit, initialValues } = useController();

    if (!formConfig) {
        return null;
    }

    return (
        <ScreenWithForm
            initialValues={initialValues}
            formConfig={formConfig}
            onSubmit={handleSubmit}
            submitButtonLabel={{ key: 'General.Next' }}
            headerProps={{
                closeIndicator: 'BOTH',
            }}
        />
    );
};

export default React.memo(HighRiskCountry);
