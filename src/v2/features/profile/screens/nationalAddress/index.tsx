import React from "react";
import ScreenWithForm from "src/v2/components/templates/screens/screenWithForm";
import useController from "./controller";

export interface INationalAddressScreenProps {
    close?: () => void;
    onSubmit?: (values: any) => void;
}
const NationalAddressScreen: React.FC<INationalAddressScreenProps> = ({ close, onSubmit }) => {
    const { formConfig, onSubmitData } = useController(close, onSubmit);

    return (
        <ScreenWithForm
            headerLabel={{ key: 'neopProfile.Address.Title' }}
            subTitleLabel={{ key: 'neopProfile.Address.Description' }}
            formConfig={formConfig}
            onSubmit={onSubmitData}
            pageCloseIndicator="POP"
            submitButtonLabel={{ key: 'SaveChanges.Button' }}
            initialValues={formConfig?.initialValues}
        />
    )
}

export default React.memo(NationalAddressScreen);