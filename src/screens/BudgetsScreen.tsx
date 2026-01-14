import React, { useState } from "react";
import { FlatList, View, TouchableOpacity } from "react-native";
import styled from "styled-components/native";
import { Container, Title, Text, ProgressBar } from "../components/common";
import SetBudgetModal from "../components/modals/SetBudgetModal";
import { useData, Budget } from "../context/DataContext";

const BudgetItemContainer = styled.View`
  padding: ${({ theme }) => theme.spacing.m}px;
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.radii.m}px;
  margin-bottom: ${({ theme }) => theme.spacing.m}px;
`;

const BudgetItemHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing.s}px;
`;

const CategoryText = styled(Text)`
  font-size: 16px;
  font-family: ${({ theme }) => theme.fonts.bold};
`;

const AmountText = styled(Text)`
  font-size: 16px;
  font-family: ${({ theme }) => theme.fonts.bold};
`;

const SubAmountText = styled(Text)`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.subtext};
`;

const BudgetsScreen = () => {
  const { budgets, updateBudget } = useData();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedBudget, setSelectedBudget] = useState<Budget | null>(null);

  const handleOpenModal = (item: Budget) => {
    setSelectedBudget(item);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedBudget(null);
  };

  const handleSaveBudget = (newTotal: number) => {
    if (selectedBudget) {
      updateBudget(selectedBudget.id, newTotal);
    }
    handleCloseModal();
  };

  return (
    <Container>
      <Title>Budgets</Title>
      <FlatList
        data={budgets}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const progress = (item.spent / item.total) * 100;
          return (
            <TouchableOpacity onPress={() => handleOpenModal(item)}>
              <BudgetItemContainer>
                <BudgetItemHeader>
                  <CategoryText>{item.category}</CategoryText>
                  <View
                    style={{ flexDirection: "row", alignItems: "flex-end" }}
                  >
                    <AmountText>{item.spent.toFixed(2)}</AmountText>
                    <SubAmountText>
                      {" "}
                      / {item.total.toFixed(2)} ETB
                    </SubAmountText>
                  </View>
                </BudgetItemHeader>
                <ProgressBar progress={progress} />
              </BudgetItemContainer>
            </TouchableOpacity>
          );
        }}
      />
      <SetBudgetModal
        isVisible={modalVisible}
        onClose={handleCloseModal}
        onSave={handleSaveBudget}
        budgetItem={selectedBudget}
      />
    </Container>
  );
};

export default BudgetsScreen;
