// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import styles from './sendMoney.style';
import {TouchableOpacity, View} from 'react-native';
import Icon from '../../components/Icons';
import Text from '../../components/Text';
import Card from '../../components/Card';
import {SendMoneyToURPayProcess} from './sendMoneyToURPayProcess';
import {useTranslation} from 'react-i18next';
import {Util} from 'urpay/utils';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {};

export const SendMoneyToURPayNewNumber = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [containerWidth, setContainerWidth] = React.useState<number>(0);
  const {t} = useTranslation();
  const onContentSizeReady = ({nativeEvent}) => {
    setContainerWidth(nativeEvent?.layout.width);
  };
  const toggleFormOpen = () => {
    Util.Functions.LayoutAnimation('easeInEaseOut');
    setIsFormOpen(!isFormOpen);
  };
  return (
    <Card style={style.newNumberCard}>
      <TouchableOpacity
        style={style.newNumberCardInnerContainer}
        onPress={toggleFormOpen}>
        <Icon
          {...getTestId('Icon.85b6db00-6a4f-410c-8cb0-d48980723b20')}
          name={'DownArrow'}
          width={14}
          height={14}
          fill={AppStylesV2.secondary_yellow}
        />
        <Text
          {...getTestId('Text.02d8bb2a-5579-4350-b8b9-8cb492da011c')}
          size={5}
          weight={'regular'}
          color={AppStylesV2.content_heading}>
          {t('sendMoney.sendToNewContact')}
        </Text>
      </TouchableOpacity>
      <View
        {...getTestId('View.4b6aba39-7907-4189-ba11-bf479e61dd4f')}
        style={{
          width: '100%',
          alignItems: 'flex-start',
          justifyContent: 'center',
        }}
        onLayout={onContentSizeReady}>
        {isFormOpen === true && containerWidth > 0 && (
          <>
            <PageSpace
              {...getTestId('PageSpace.b3666658-e9e9-45b5-bfe6-159f034bf511')}
            />
            <SendMoneyToURPayProcess
              {...getTestId(
                'SendMoneyToURPayProcess.2d2a728b-2073-4c84-88d1-0a285e4c9a88'
              )}
              requireNameFromContact={true}
              width={containerWidth}
            />
          </>
        )}
      </View>
    </Card>
  );
};
