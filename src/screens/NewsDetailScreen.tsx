import React from 'react';

import styled from 'styled-components/native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'NewsDetail'>;

const Container = styled.SafeAreaView`
  flex: 1;
`;

const Placeholder = styled.Text`
  padding: 16px;
`;

export default function NewsDetailScreen({ route }: Props) {
  return (
    <Container>
      <Placeholder>News detail will be here</Placeholder>
    </Container>
  );
}
