import React from 'react';

import styled from 'styled-components/native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'NewsList'>;

const Container = styled.SafeAreaView`
  flex: 1;
`;

const Placeholder = styled.Text`
  padding: 16px;
`;

export default function NewsListScreen({ navigation }: Props) {
  return (
    <Container>
      <Placeholder>News list will be here</Placeholder>
    </Container>
  );
}
