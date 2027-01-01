import ScreenWithScroll from "src/v2/components/templates/screens/screenWithScroll";
import View from "src/v2/components/atoms/view";
import useController from "./controller";
import { useStyle } from "src/Theme/useStyle";
import styles from "./styles";
import React, { useRef, useMemo } from "react";
import CellView from "src/v2/components/molecules/cellView";
import InfoModal, { InfoModelRef } from "src/v2/components/templates/sheets/infoModal";
import { BUTTON_TYPES } from "src/v2/components/atoms/button/constants";
import { useTheme } from "src/Theme/useTheme";

const SettingsLanding: React.FC = () => {
  const {
    data, 
    onItemPress, 
    loading, 
    modalType,
    handleContinueToAutoTopup,
    handleContinueToAlert,
    handleDiscardModal,
    infoModalRef
  } = useController();
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();

  const modalProps = useMemo(() => {
    if (modalType === 'AUTO_TOPUP') {
      return {
        titleLabel: { key: 'neoC&P.TurnO.Title1' },
        messageLabel: { key: 'neoC&P.TurnO.Des1' },
        primaryAction: handleContinueToAutoTopup,
      };
    } else if (modalType === 'ALERT') {
      return {
        titleLabel: { key: 'neoC&P.TurnO.Title2' },
        messageLabel: { key: 'neoC&P.TurnO.Des2' },
        primaryAction: handleContinueToAlert,
      };
    }
    return {
      titleLabel: { key: '' },
      messageLabel: { key: '' },
      primaryAction: () => {},
    };
  }, [modalType, handleContinueToAutoTopup, handleContinueToAlert]);

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {key: "neoC&P.MoneySetting.Title1"},
        closeIndicator: 'BOTH',
      }}
    >
      <View style={viewStyle.container}>
        {data.map((item,index) => (
          <CellView avatar={item.avatar} title={item.title} subtitle={item.subtitle} id={`${index}`} onPress={()=>onItemPress(item.id)} skeleton={loading} />
        ))}
      </View>
      
      <InfoModal
        ref={infoModalRef}
        isOpen={false}
        onClose={handleDiscardModal}
        titleLabel={modalProps.titleLabel}
        messageLabel={modalProps.messageLabel}
        icon={{
          name: 'revamp#exclamationMark',
          backgroundColor: AppStylesV2.neutrals_50,
        }}
        primaryButton={{
          label: { key: 'Continue.Button' },
          action: modalProps.primaryAction,
          disable: false,
          type: BUTTON_TYPES.PRIMARY_DEFAULT,
        }}
        secondaryButton={{
          label: { key: 'Discard.Button' },
          action: handleDiscardModal,
          disable: false,
        }}
        snapPoint={600}
      />
    </ScreenWithScroll>
  );
};

export default React.memo(SettingsLanding);