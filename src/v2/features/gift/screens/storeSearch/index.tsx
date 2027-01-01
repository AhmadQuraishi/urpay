import React from 'react';
import useController from './useController';
// import {useStyle} from 'src/Theme/useStyle';
// import styles from './styles';
import SearchComponentsListFactory from 'src/v2/features/marketplace/components/SearchComponentsListFactory';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import useHeaderActions from 'src/v2/features/marketplace/hooks/useHeaderActions';

const StoreSearch: React.FC = () => {
  const {rightActions} = useHeaderActions(['cart']);
  const {
    searchConfiguration,
    SearchScreenComponents,
    searchKeyword,
    setSearchKeyword,
    onProductCardPress,
  } = useController();
  return (
    <ScreenWithScroll
      headerProps={{
        closeIndicator: 'POP',
        headerLabel: {key: 'neopGifts.Store.Title'}, // TODO: translate
        subTitleLabel: {key: 'neopGifts.Store.Description'}, // TODO: translate
        rightActions,
      }}>
      <SearchComponentsListFactory
        isPhysicalProduct={false}
        productListConfiguration={searchConfiguration}
        screenComponents={SearchScreenComponents}
        setSearchKeyword={setSearchKeyword}
        searchKeyword={searchKeyword}
        onProductCardPress={onProductCardPress}
      />
    </ScreenWithScroll>
  );
};

export default React.memo(StoreSearch);
