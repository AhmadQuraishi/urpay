import React from 'react';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import useController from './controller';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';

const CreateTicketScrenn: React.FC = () => {
    const {
        config,
        handleSubmit,
    } = useController();
    const viewStyles = useStyle(styles);


    // console.log('The config in CreateTicketScrenn is ---->', config);
    // console.log('The Sections are' , config.sections)
    // console.log('The config type' , typeof(config) );
    
    return (
        <ScreenWithForm
            formConfig={config}
            pageCloseIndicator='POP'
            onSubmit={handleSubmit}
        />
    );
};

export default React.memo(CreateTicketScrenn);
