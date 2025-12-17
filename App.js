import { StatusBar } from "expo-status-bar";
import styled from "styled-components/native";

const Container = styled.View`
  flex: 1;
  background-color: pink;
  align-items: center;
  justify-content: center;
`;

const Title = styled.Text`
  font-size: 30px;
`;

export default function App() {
  return (
    <Container>
      <Title>Daily Motive</Title>
      <StatusBar style="auto" />
    </Container>
  );
}
