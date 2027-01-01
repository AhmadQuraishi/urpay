import { ParamListBase, TabNavigationState } from '@react-navigation/core';
import React from 'react';
import { View } from 'react-native';
import { useStyle } from 'src/Theme/useStyle';
import NavigationBarItem, { NavigationItem } from '../../molecules/navigationItem';
import styles from './styles';
interface INavigationBarProps {
  items: NavigationItem[];
  onItemPress?: (item: NavigationItem, index: number) => void;
  state: TabNavigationState<ParamListBase>
}

const NavigationBar: React.FC<INavigationBarProps> = ({
  items,
  onItemPress,
  state
}) => {

  const viewStyle = useStyle(styles);

  const handleItemPress = (item: NavigationItem, index: number) => {
    if (onItemPress) {
      onItemPress(item, index);
    }
  };

  return (
    <View style={[viewStyle.container]}>
      <View style={viewStyle.navigationContainer}>
        {items.map((item, index) => (
          <NavigationBarItem key={item.id} isActive={state.index === index} item={item}  onPress={()=>handleItemPress(item,index) }/>
        ))}
      </View>
    </View>
  );
};

export default React.memo(NavigationBar); 