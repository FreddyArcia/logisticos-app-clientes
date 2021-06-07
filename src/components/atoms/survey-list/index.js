import React from 'react';
import { FlatList, View, Dimensions, StatusBar, Platform  } from 'react-native';
import styled from './style';
import SurveyListItem from '_atoms/survey-list-item/index';
import Heading from '_atoms/heading/index';
import rgba from '_utils/rgba/index';

const onKeyExtractor = (item, index) => item ? (item.id ? item.id.toString() : `empty-${index}`) : `empty-${index}`;

const createEmptyElementsArray = (size, isLast) => {
  let toPush = [];

  for(let i = 0; i < size; i++) {
    toPush.push({ isLast});
  }

  return toPush;
};

const SubModuleListItem = (props) => {
  const onRenderQuestionItem = ({item}) => <SurveyListItem {...item} onChange={props.onChange} />;
  console.log('Submodule list re render');
  return (
    <View
      style={{
        paddingVertical: 0,
      }}
    >
      <View
            style={{
              backgroundColor: rgba('#0f1e15', 0.1),
              minHeight: 50,         
              paddingTop: 20,
              paddingBottom: 20,
              borderBottomWidth: 1,
              borderStyle: 'solid',
              borderBottomColor: rgba('#0f1e15', 0.2)
            }}
          >
            <Heading size={3} bold center>{ props.subModule }</Heading>
          </View>
      <FlatList
          initialNumToRender={3}
          windowSize={1}
          maxToRenderPerBatch={3}
          removeClippedSubviews={true}
          showsVerticalScrollIndicator={false}
          data={props.questions}
          renderItem={onRenderQuestionItem}
          keyExtractor={onKeyExtractor}
          
      />
    </View>
  )
};

const MemoizedSubModuleListItem = React.memo(SubModuleListItem,  (prev, next) => {
  if(prev.lastUpdate == next.lastUpdate) {
    return true;
  }

  // Re render
  return false;
});

const SubModuleList = (props) => {
  const items = props.items;
  const onRenderSubModuleQuestionItem = ({item}) => <MemoizedSubModuleListItem {...item} onChange={(question) => {
    props.onChange(question, item);
  }} />;

  return (
      <FlatList
        windowSize={1}
        maxToRenderPerBatch={2}
        removeClippedSubviews={true}
        showsVerticalScrollIndicator={false}
        data={items}
        renderItem={onRenderSubModuleQuestionItem}
        keyExtractor={onKeyExtractor}  
      />
  );
};

const ModuleListItem = (props) => {
  const window = Dimensions.get('window');
  const width = window.width; 

  return (
    <>
    {
      props.id && (
        <View
          style={{
            paddingVertical: 0
          }}
        >
          <View
            style={{
              minHeight: 50,         
              paddingTop: 20,
              paddingBottom: 20,
              borderBottomWidth: 1,
              borderStyle: 'solid',
              borderBottomColor: rgba('#0f1e15', 0.2)
            }}
          >
            <Heading size={2} black center>{ props.module }</Heading>
          </View>
          <SubModuleList
            items={props.questionSubmodules} 
            onChange={props.onChange}
          />
        </View>
      )
    }
    {
      !props.id && (
        <>
        {
          props.isLast && (
            <View
              style={{
                minHeight: 40
              }}
            >
            </View>
          )
        }
        {
          !props.isLast && (
            <View
              style={{
                minHeight: 120 + ((259 * width) / 1016) - ((Platform.OS === 'ios') ? 0 : StatusBar.currentHeight)
              }}
            >
            </View>
          )
        }
        </>
      )
    }
    </>

  )
};

const ModuleList = (props) => {
  const items = props.items;
  const onRenderModuleQuestionItem = ({item}) => <ModuleListItem {...item} onChange={props.onChange} />;

  return (
      <FlatList
        windowSize={1}
        maxToRenderPerBatch={1}
        removeClippedSubviews={true}
        showsVerticalScrollIndicator={false}
        data={items}
        renderItem={onRenderModuleQuestionItem}
        keyExtractor={onKeyExtractor}  
      />
  );
};

const Component = (props) => {  
  const items = [...createEmptyElementsArray(1), ...props.items, ...createEmptyElementsArray(1, true)];

  return (
    <ModuleList
      onChange={props.onChange}
      items={items}
    />
  )
};

export default styled(Component);