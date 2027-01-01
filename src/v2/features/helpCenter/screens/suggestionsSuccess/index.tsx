import React from 'react';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import useController from './controller';

const SuggestionsSuccessScreen: React.FC = () => {
    const { handleDone } = useController();

    return (
        <ScreenWithSuccess
            titleLabel={{ key: 'Help&Sup.Suggestions.Success.Title' }}
            messageLabel={{ key: 'Help&Sup.Suggestions.Success.Subtitle' }}
            primaryButton={{
                label: { key: 'general.done' },
                onPress: handleDone,
            }}
        />
    );
};

export default React.memo(SuggestionsSuccessScreen);
