// @flow
import * as React from 'react';
import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';
import {PrivateRoutes} from '../../routes/RoutesList';
import {Title} from '../../components/Title';
import {Cards_SelectCard_CardsList} from './cardsList';
import {Cards_SelectCard_Features} from './featuresList';
import Button from '../../components/Button';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';
import {useDispatch} from 'react-redux';

type Props = {};
export const Cards_AddNewCard = (props: Props) => {
  const [selectedCardIndex, setSelectedCardIndex] = React.useState(0);
  const dispatch = useDispatch();

  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  }, []);

  const goBack = () => {
    if (props.navigation.canGoBack()) {
      props.navigation.goBack();
    } else {
      props.navigation.reset({
        index: 0,
        routes: [{name: PrivateRoutes.DASHBOARD.DASHBOARD}],
      });
    }
  };

  const setSelectedCard = (index: number) => {
    setSelectedCardIndex(index);
  };

  const selectCard = () => {
    props.navigation.push(PrivateRoutes.CARDS.ADD_NEW_SELECT_THEME, {
      cardIndex: selectedCardIndex,
    });
  };

  return (
    <PageContainer withPadding={false}>
      <AppHeader
        headerText={'Product Type'}
        leftIcon={{icon: 'Back', action: goBack}}
      />
      <PageContainer
        withPadding={true}
        withScroll={true}
        style={{paddingTop: 20}}>
        <Title title={'SELECT PRODUCT TYPE'} />
        <Cards_SelectCard_CardsList setSelectedCardIndex={setSelectedCard} />
        <Cards_SelectCard_Features selectedCardIndex={selectedCardIndex} />
        <Button
          label={'Select'}
          action={selectCard}
          type={'primary'}
          style={{marginTop: 20}}
        />
      </PageContainer>
    </PageContainer>
  );
};
