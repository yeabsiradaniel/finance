import React from "react";
import { FlatList } from "react-native";
import styled from "styled-components/native";
import { Container, Title, Text } from "../components/common";
import { Ionicons } from "@expo/vector-icons";
import { useData } from "../context/DataContext";
import { useTheme } from "styled-components/native";

const TransactionItemContainer = styled.View`
  flex-direction: row;
  align-items: center;
  padding: ${({ theme }) => theme.spacing.m}px;
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.radii.m}px;
  margin-bottom: ${({ theme }) => theme.spacing.m}px;
`;

const IconContainer = styled.View`
  margin-right: ${({ theme }) => theme.spacing.m}px;
`;

const TransactionDetails = styled.View`
  flex: 1;
`;

const TransactionAmount = styled(Text)<{ isPositive: boolean }>`
  font-size: 18px;
  font-family: ${({ theme }) => theme.fonts.bold};
  color: ${({ isPositive, theme }) =>
    isPositive ? theme.colors.success : theme.colors.error};
`;

const getCategoryIcon = (category: string) => {
  switch (category) {
    case "Food":
      return "fast-food";
    case "Salary":
      return "cash";
    case "Transport":
      return "car";
    case "Entertainment":
      return "film";
    case "Shopping":
      return "cart";
    case "Freelance":
      return "briefcase";
    case "Bills":
      return "document-text";
    default:
      return "help-circle";
  }
};

const TransactionsScreen = () => {
  const { transactions } = useData();
  const theme = useTheme();

  return (
    <Container>
      <Title>Transactions</Title>
      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TransactionItemContainer>
            <IconContainer>
              <Ionicons
                name={getCategoryIcon(item.category) as any}
                size={24}
                color={theme.colors.text}
              />
            </IconContainer>
            <TransactionDetails>
              <Text>{item.description}</Text>
              <Text style={{ color: theme.colors.subtext }}>{item.date}</Text>
            </TransactionDetails>
            <TransactionAmount isPositive={item.amount > 0}>
              {item.amount > 0
                ? `+${item.amount.toFixed(2)} ETB`
                : `-${Math.abs(item.amount).toFixed(2)} ETB`}
            </TransactionAmount>
          </TransactionItemContainer>
        )}
      />
    </Container>
  );
};

export default TransactionsScreen;
