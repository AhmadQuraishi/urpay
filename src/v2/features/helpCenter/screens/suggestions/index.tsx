import React from 'react';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';
import useController from './controller';

const SuggestionsScreen: React.FC = () => {
    const { formConfig, loading, handleSubmit } = useController();

    return (
        <ScreenWithForm
            headerProps={{
                headerLabel: { key: 'Help&Sup.Suggestions.Header' },
                subTitleLabel: { key: 'Help&Sup.Suggestions.Subtitle' },
                // type: 'action',
                closeIndicator: 'POP',
            }}
            formConfig={formConfig}
            screenLoader={loading}
            onSubmit={handleSubmit}
            submitButtonLabel={{ key: 'general.submit' }}
        />
    );
};

export default React.memo(SuggestionsScreen);
