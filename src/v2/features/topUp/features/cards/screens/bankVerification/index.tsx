import { RouteProp } from "@react-navigation/core";
import ScreenWithMicroSite from "src/v2/components/templates/screens/screenWithMicroSite";

export interface IBankVerificationProps {
    route: RouteProp<
    {
      params: {
        microSiteURL: string;
        closeMicroSite: (isForcedClose: boolean, withError?: boolean, paymentID?: string) => void;
        onMessage: (event: any) => void;
        injectedJavaScript?:string;
      };
    },
    'params'
  >;

}
const BankVerification: React.FC<IBankVerificationProps> = ({ route }) => {
    const { microSiteURL, closeMicroSite, onMessage, injectedJavaScript } = route?.params || {};
    return (
        <ScreenWithMicroSite
          headerProps={{
              closeIndicator: 'POP',
          }}
            url={microSiteURL || ''}
            onClose={closeMicroSite}
            onMessage={onMessage}
            action="confirmPayment"
            injectedJavaScript={injectedJavaScript}
        />
    );
};

export default BankVerification;