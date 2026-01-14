import React, { useState } from "react";
import { Button } from "react-native";
import { useNavigation } from "@react-navigation/native";
import styled from "styled-components/native";
import { Container, Title, Text } from "../components/common";
import { useData } from "../context/DataContext";

const Input = styled.TextInput`
  background-color: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  padding: ${({ theme }) => theme.spacing.m}px;
  border-radius: ${({ theme }) => theme.radii.m}px;
  font-size: 16px;
  margin-bottom: ${({ theme }) => theme.spacing.m}px;
`;

const SwitchContainer = styled.View`
  flex-direction: row;
  justify-content: space-around;
  margin-bottom: ${({ theme }) => theme.spacing.l}px;
`;

const TypeButton = styled.TouchableOpacity<{ active: boolean }>`
  padding: 10px 20px;
  border-radius: ${({ theme }) => theme.radii.l}px;
  background-color: ${({ theme, active }) =>
    active ? theme.colors.primary : "transparent"};
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.primary};
`;

const AddTransactionScreen = () => {
  const navigation = useNavigation();
  const { addTransaction, budgets } = useData();
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState(budgets[0]?.category || "General");
  const [type, setType] = useState<"expense" | "income">("expense");

  const handleSave = () => {
    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || description === "" || category === "") {
      alert("Please fill all fields correctly.");
      return;
    }

    addTransaction({
      amount: type === "expense" ? -numericAmount : numericAmount,
      description,
      category,
    });

    navigation.goBack();
  };

  return (
    <Container>
      <Title>Add Transaction</Title>

      <SwitchContainer>
        <TypeButton
          active={type === "expense"}
          onPress={() => setType("expense")}
        >
          <Text>Expense</Text>
        </TypeButton>
        <TypeButton
          active={type === "income"}
          onPress={() => setType("income")}
        >
          <Text>Income</Text>
        </TypeButton>
      </SwitchContainer>

      <Input
        placeholder="Amount (ETB)"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
        placeholderTextColor="#999"
      />
      <Input
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        placeholderTextColor="#999"
      />
      <Input
        placeholder="Category"
        value={category}
        onChangeText={setCategory}
        placeholderTextColor="#999"
      />
      <Button title="Save Transaction" onPress={handleSave} />
    </Container>
  );
};

export default AddTransactionScreen;
