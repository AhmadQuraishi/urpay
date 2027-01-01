import React from 'react';

import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import useController from './controller';

import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import Card from 'src/v2/components/atoms/card';
import Icon from 'src/v2/components/atoms/media/icon';
import Text from 'src/v2/components/atoms/text';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import {View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import languageUtil from 'src/util/languageUtil';
const ContractRow = React.memo(
  ({
    item,
    onOpen,
    viewStyle,
  }: {
    item: any;
    onOpen: (it: any) => void;
    viewStyle: any;
  }) => {
    const handlePress = React.useCallback(
      () => onOpen(item),
      [onOpen, item.documentId]
    );

    return (
      <Card key={item.documentId} style={viewStyle.cardStyle}>
        <TouchableOpacity onPress={handlePress} style={viewStyle.row}>
          <Icon name="BlueDocument" width={24} height={24} />
          <PageSpace size={12} isHorizontal />
          <Text
            label={
              languageUtil.GetVariableTranslation({
                en: item.documentNameEnglish,
                ar: item.documentNameArabic,
              }) || item.documentName
            }
            textSize="M"
          />
        </TouchableOpacity>
      </Card>
    );
  }
);

const AdvanceSalaryContrats: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {contracts, confirming, signContracts, openDoc} = useController();

  const footerProps = React.useMemo(
    () => ({
      primaryButton: {
        onPress: signContracts,
        label: {key: 'Confirm.Button'},
      },
    }),
    [signContracts]
  );

  const headerProps = React.useMemo(
    () => ({
      headerLabel: {key: 'Emkan.ContractD.Title1'},
      subTitleLabel: {key: 'Emkan.ContractD.Description'},
      closeIndicator: 'POP',
    }),
    []
  );

  return (
    <ScreenWithScroll
      screenLoader={confirming}
      footerProps={footerProps}
      headerProps={headerProps}>
      {contracts.map((item: any) => (
        <ContractRow
          key={item.documentId}
          item={item}
          onOpen={openDoc}
          viewStyle={viewStyle}
        />
      ))}
    </ScreenWithScroll>
  );
};

export default React.memo(AdvanceSalaryContrats);
