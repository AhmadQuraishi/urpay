import { View, GestureResponderEvent } from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import { MemoExoticComponent, ReactNode, useMemo } from 'react';
import Text, { LabelTranslationType } from '../../atoms/text';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import React from 'react';
import Icon from '../../atoms/media/icon';
import { PrivateRoutes } from 'src/routes/RoutesList';
import BillCount from 'src/v2/components/molecules/navigationItem/billCount';
import Lottie from '../../atoms/media/lottie';
import { width } from 'src/features/marketplace/digital/util';
import { lottieAnimations } from '../../atoms/media/lottie/constants';
import { getScreenWidth } from 'urpay/utils/dimensionsUtil';

export interface NavigationItem {
  id: string;
  label: LabelTranslationType;
  icon: string;
  component: MemoExoticComponent<() => ReactNode>;
  route: string;
}

interface INavigationBarItemProps {
  isActive: boolean;
  item: NavigationItem;
  onPress: (event: GestureResponderEvent) => void;
}

const NavigationBarItem: React.FC<INavigationBarItemProps> = ({
  item,
  isActive,
  onPress,
}) => {
  const viewStyle = useStyle(styles);
  const lottieRef = React.useRef<any>(null);

  React.useEffect(() => {
    if (isActive) {
      lottieRef.current?.play?.();
    } else {
      lottieRef.current?.reset?.();
    }
  }, [isActive]);

  const animation = lottieAnimations[item.id];
  const AnimatedView = useMemo(() => {
    return (<Lottie
      ref={lottieRef}
      name={item.id}
      style={{ width: 24, height: 24}}
      colorFilters={[
        {
          keypath: '**.Fill', color:
            viewStyle.activeLabel.color
        },
      ]}
    />)
  }, [item.id, viewStyle.activeLabel.color]);

  return (
    <TouchableOpacity
      key={item.id}
      style={viewStyle.navigationItem}
      onPress={onPress}>

      {isActive && <View style={[viewStyle.activeLine]} />}
      <View style={viewStyle.iconContainer}>
        {!!animation && isActive ?
          AnimatedView :
          <Icon
            name={item.icon}
            width={24}
            height={24}
            fill={isActive ? viewStyle.activeIcon : viewStyle.inactiveColor}
          />}
        {item.id === PrivateRoutes.MAIN_TABS.PAYMENTS && <BillCount />}
      </View>
      <Text
        textSize="XS"
        style={viewStyle.label}
        color={
          isActive ? viewStyle.activeLabel.color : viewStyle.inactiveLabel.color
        }
        label={item.label}
      />
    </TouchableOpacity >
  );
};

export default React.memo(NavigationBarItem);
