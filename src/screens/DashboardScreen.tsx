import React from "react";
import styled from "styled-components/native";
import {
  Dimensions,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Platform,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { BarChart } from "react-native-chart-kit";
import { Container, Title, Text } from "../components/common";
import { Ionicons } from "@expo/vector-icons";
import { useData } from "../context/DataContext";
import { useTheme } from "styled-components/native";

const screenWidth = Dimensions.get("window").width;

const BalanceContainer = styled.View`
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing.l}px;
`;

const BalanceAmount = styled(Text)`
  font-size: 48px;
  font-family: ${({ theme }) => theme.fonts.bold};
`;

const SummaryContainer = styled.View`
  flex-direction: row;
  justify-content: space-around;
  margin-bottom: ${({ theme }) => theme.spacing.l}px;
`;

const SummaryItem = styled.View`
  align-items: center;
`;

const SummaryLabel = styled(Text)`
  color: ${({ theme }) => theme.colors.subtext};
  margin-bottom: ${({ theme }) => theme.spacing.xs}px;
`;

const SummaryAmount = styled(Text)`
  font-size: 20px;
  font-family: ${({ theme }) => theme.fonts.bold};
`;

const ChartTitle = styled(Title)`
  font-size: 18px;
  margin-top: ${({ theme }) => theme.spacing.l}px;
  margin-bottom: ${({ theme }) => theme.spacing.m}px;
`;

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
  font-size: 16px;
  font-family: ${({ theme }) => theme.fonts.bold};
  color: ${({ isPositive, theme }) =>
    isPositive ? theme.colors.success : theme.colors.error};
`;

const Fab = styled.TouchableOpacity`
  position: absolute;
  bottom: 30px;
  right: 30px;
  width: 60px;
  height: 60px;
  border-radius: 30px;
  background-color: ${({ theme }) => theme.colors.primary};
  justify-content: center;
  align-items: center;
  ${Platform.OS === "ios"
    ? `
      shadow-color: #000;
      shadow-offset: 0px 2px;
      shadow-opacity: 0.25;
      shadow-radius: 3.84px;
    `
    : `
      elevation: 8;
    `}
`;

const getCategoryIcon = (category: string) => {
  switch (category) {
    case "Food":
      return "fast-food";
    case "Salary":
      return "cash";
    case "Transport":
      return "car";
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

const DashboardScreen = () => {
  const navigation = useNavigation();
  const { transactions } = useData();
  const theme = useTheme();

  const totalBalance = transactions.reduce((sum, t) => sum + t.amount, 0);
  const totalIncome = transactions
    .filter((t) => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = transactions
    .filter((t) => t.amount < 0)
    .reduce((sum, t) => sum + t.amount, 0);
  const recentTransactions = transactions.slice(0, 3);

  const spendingByCategory = transactions
    .filter((t) => t.amount < 0)
    .reduce(
      (acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
        return acc;
      },
      {} as Record<string, number>,
    );

  const barChartData = {
    labels: Object.keys(spendingByCategory).slice(0, 4),
    datasets: [{ data: Object.values(spendingByCategory).slice(0, 4) }],
  };

  const chartConfig = {
    backgroundGradientFromOpacity: 0,
    backgroundGradientToOpacity: 0,
    color: (opacity = 1) =>
      theme.colors.text.replace(")", `, ${opacity})`).replace("rgb", "rgba"),
    strokeWidth: 2,
    barPercentage: 0.5,
    decimalPlaces: 0,
  };

  return (
    <Container>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Title>Dashboard</Title>
        <BalanceContainer>
          <SummaryLabel>Current Balance</SummaryLabel>
          <BalanceAmount>{totalBalance.toFixed(2)} ETB</BalanceAmount>
        </BalanceContainer>
        <SummaryContainer>
          <SummaryItem>
            <SummaryLabel>Income</SummaryLabel>
            <SummaryAmount>{totalIncome.toFixed(2)} ETB</SummaryAmount>
          </SummaryItem>
          <SummaryItem>
            <SummaryLabel>Expenses</SummaryLabel>
            <SummaryAmount>
              {Math.abs(totalExpenses).toFixed(2)} ETB
            </SummaryAmount>
          </SummaryItem>
        </SummaryContainer>

        {barChartData.labels.length > 0 && (
          <>
            <ChartTitle>Spending by Category</ChartTitle>
            <BarChart
              data={barChartData}
              width={screenWidth - 16}
              height={240}
              chartConfig={chartConfig}
              yAxisLabel=""
              yAxisSuffix=" ETB"
              verticalLabelRotation={20}
              fromZero={true}
              style={{
                borderRadius: 16,
                paddingRight: 40,
                paddingLeft: 20,
              }}
            />
          </>
        )}

        <ChartTitle>Recent Transactions</ChartTitle>
        <FlatList
          data={recentTransactions}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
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
      </ScrollView>
      <Fab onPress={() => navigation.navigate("AddTransaction")}>
        <Ionicons name="add" size={30} color="white" />
      </Fab>
    </Container>
  );
};

export default DashboardScreen;
