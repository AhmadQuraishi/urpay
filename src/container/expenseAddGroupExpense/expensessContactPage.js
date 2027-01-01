//@flow

import getTestId from 'urpay/utils/getTestId';
import {Tabs} from '../../components/Tabs';
import {ExpenssesContactsFromContacts} from './expenssesContactsFromContacts';
import {ExpensesContactsFromGroup} from './expenssesContactsFromGroup';
import React from 'react';
import PageContainer from '../../components/PageContainer';
import {Style as styles} from './addContactsGroup.style';
import {SearchInput} from '../../components/SearchInput/searchInput';
import Text from '../../components/Text';
import {useTranslation} from 'react-i18next';
import {SliderModalTitle} from '../../components/SliderModalV2/sliderModalV2';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  withTabs: boolean,
};

export const ExpenssesContactsPage = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const Style = useStyle(styles);
  const [tab, setTab] = React.useState(0);
  const [searchable, setSearchable] = React.useState(null);
  const {t} = useTranslation();
  return (
    <PageContainer
      {...getTestId('PageContainer.58bb32dc-110f-4666-8897-401a2d6cf02b')}
      style={Style.mainContainer}
      withPadding={true}>
      <SliderModalTitle
        {...getTestId('SliderModalTitle.85887e9d-bfa1-403c-b74d-498050303e32')}
        title={t(
          tab === 0 ? 'expenses.selectContacts' : 'expenses.selectGroup'
        )}
      />
      <Text
        {...getTestId('Text.b0f07b84-629c-4188-b18c-bace578e9ce9')}
        style={{
          paddingVertical: AppStylesV2.page_padding,
          textAlign: 'center',
        }}
        color={AppStylesV2.content_paragraph}
        size={6}>
        {t('expenses.messages.addContact')}
      </Text>
      <SearchInput
        withBorder={true}
        onChange={setSearchable}
        placeholder={t('expenses.searchForAContact')}
        placeholderTextColor={AppStylesV2.content_paragraph}
      />
      {props.withTabs && (
        <Tabs
          {...getTestId('Tabs.e7cfed25-d030-47c2-a4d4-1c046284220f')}
          type={2}
          items={[t('expenses.contacts'), t('expenses.groups')]}
          activeTab={tab}
          onPress={(index) => setTab(index)}
        />
      )}
      {(tab == 0) === true && (
        <ExpenssesContactsFromContacts
          {...getTestId(
            'ExpenssesContactsFromContacts.e93ed8d2-1b9c-412b-8f6a-7cbe4f2047f9'
          )}
          searchValue={searchable}
        />
      )}
      {tab === 1 && (
        <ExpensesContactsFromGroup
          {...getTestId(
            'ExpensesContactsFromGroup.6c251f0b-ec1c-4677-bb64-f7148ffc673d'
          )}
          searchValue={searchable}
        />
      )}
    </PageContainer>
  );
};
