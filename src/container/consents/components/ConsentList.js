import React from 'react';
import {FlatList} from 'react-native';
import ConsentListItem from './ConsentListItem';

export default function ConsentList({data, onItemPress}) {
  return (
    <FlatList
      data={data}
      renderItem={({item}) => (
        <ConsentListItem item={item} onItemPress={onItemPress} />
      )}
      keyExtractor={(item, index) => item?.id?.toString() ?? index}
    />
  );
}
