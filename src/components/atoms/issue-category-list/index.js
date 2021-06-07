import React from 'react';
import { FlatList } from 'react-native';
import styled from './style';
import IssueCategoryListItem from '_atoms/issue-category-list-item/index';

const Component = (props) => {  
  const items = [...props.items];
    return (
      <FlatList 
          showsVerticalScrollIndicator={false}
          data={items}
          renderItem={({item}) => <IssueCategoryListItem {...item} onSelect={props.onSelect} item={item} />}
          keyExtractor={(item, index) => item ? item.id.toString() : `empty-${index}`}
          
      />
    );
};

export default styled(Component);