import getTestId from 'urpay/utils/getTestId';
import {View} from 'react-native';
import IconsV2 from '../IconsV2';
import Text from '../TextV2';
import {useTheme} from 'src/Theme/useTheme';

const DisclimarModel = (props) => {
  const {AppStylesV2} = useTheme();
  return props.showDisclimar ? (
    <View
      {...getTestId('View.a0d455a0-b5e2-4c02-a7ec-d3c7a5156294')}
      style={{
        borderRadius: 16,
        backgroundColor: AppStylesV2.button_secondary,
        padding: 16,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        ...props?.style,
      }}>
      <IconsV2
        {...getTestId('IconsV2.0645f96c-2d79-4ed7-ad59-735adae37e0a')}
        name={props.icon}
        width={16}
        height={16}
        stroke={AppStylesV2.content_action}
      />
      <Text
        {...getTestId('Text.46c2c096-97ca-4113-8817-3bf0c9e47be8')}
        size={12}
        color={AppStylesV2.content_action}
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          marginHorizontal: 4,
        }}>
        {props.messageText}
      </Text>
    </View>
  ) : null;
};

export default DisclimarModel;
