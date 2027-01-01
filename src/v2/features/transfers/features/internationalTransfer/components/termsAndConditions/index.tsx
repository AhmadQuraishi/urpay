import React from 'react';
import {useNavigation} from '@react-navigation/native';
import Text from 'src/v2/components/atoms/text';
import Link from 'src/v2/components/atoms/link';
import View from 'src/v2/components/atoms/view';
import {useStyle} from 'src/Theme/useStyle';
import {styles} from './styles';
import {InternationalTransferScreenNames} from '../../types';
import {mtoFactory} from 'src/v2/features/transfers/business/factories';
import {MTO} from 'src/v2/features/transfers/business/types';

export interface ITermsAndConditionsProps {
  transferOption: string;
}

const TermsAndConditions: React.FC<ITermsAndConditionsProps> = ({
  transferOption,
}) => {
  const navigation = useNavigation<any>();
  const style = useStyle(styles);

  const termsUrl = React.useMemo(() => {
    if (!transferOption) return '';

    try {
      const adapter = mtoFactory.getAdapter(transferOption);
      if (adapter.getTermsUrl) {
        return adapter.getTermsUrl();
      }
    } catch {
      // Fallback if adapter not found
    }

    return '';
  }, [transferOption]);

  const handlePress = React.useCallback(() => {
    if (termsUrl) {
      navigation.navigate(
        InternationalTransferScreenNames.TERMS_AND_CONDITIONS,
        {
          url: termsUrl,
        }
      );
    }
  }, [termsUrl, navigation]);

  const hintKey = React.useMemo(() => {
    if (!transferOption) return 'IntTransfer.ConfirmTerms.Hint';
    try {
      const mtoEnum = mtoFactory.mapMtoConstantToEnum(transferOption);
      if (mtoEnum === MTO.WesternUnion) {
        return 'IntTransferWU.ConfirmTerms.Hint';
      }
    } catch {
      // Fallback
    }
    return 'IntTransfer.ConfirmTerms.Hint';
  }, [transferOption]);

  return (
    <View style={style.container}>
      <Text textSize="XS" weight="light" label={{key: hintKey}} />
      <Link
        label={{key: 'moneyGram.termsAndConditions'}}
        textSize="XS"
        weight="bold"
        onPress={handlePress}
        style={style.link}
      />
    </View>
  );
};

export default React.memo(TermsAndConditions);
