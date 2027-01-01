import ScreenWithForm from "src/v2/components/templates/screens/screenWithForm";
import useController from "./controller";
import React from "react";

const EnterPhoneNumber: React.FC = () => {
    const { formConfig, onSubmit, userMobile } = useController();

    return (
        <ScreenWithForm
            headerLabel={{ key: 'neopProfile.Mobile.Title' }}
            subTitleLabel={{ key: 'neopProfile.Mobile.Description' }}
            formConfig={formConfig}
            onSubmit={onSubmit}
            pageCloseIndicator="BOTH"
            initialValues={{
                currentPhoneNumber: userMobile,
                newPhoneNumber: '',
            }}
        />
    )
}

export default React.memo(EnterPhoneNumber);