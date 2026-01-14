import React, { useState } from "react";
import { Modal, TouchableOpacity } from "react-native";
import styled from "styled-components/native";
import { Text, Title } from "../common";

const ModalOverlay = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.5);
`;

const ModalContent = styled.View`
  width: 80%;
  padding: ${({ theme }) => theme.spacing.l}px;
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.radii.l}px;
`;

const ModalTitle = styled(Title)`
  margin-bottom: ${({ theme }) => theme.spacing.m}px;
`;

const Input = styled.TextInput`
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  padding: ${({ theme }) => theme.spacing.m}px;
  border-radius: ${({ theme }) => theme.radii.m}px;
  font-size: 16px;
  margin-bottom: ${({ theme }) => theme.spacing.l}px;
`;

const ButtonContainer = styled.View`
  flex-direction: row;
  justify-content: flex-end;
`;

const SaveButton = styled.TouchableOpacity`
  background-color: ${({ theme }) => theme.colors.primary};
  padding: 10px 20px;
  border-radius: ${({ theme }) => theme.radii.m}px;
  margin-left: ${({ theme }) => theme.spacing.m}px;
`;

const CancelButton = styled.TouchableOpacity`
  padding: 10px 20px;
`;

interface SetBudgetModalProps {
  isVisible: boolean;
  onClose: () => void;
  onSave: (newTotal: number) => void;
  budgetItem: {
    id: string;
    category: string;
    spent: number;
    total: number;
  } | null;
}

const SetBudgetModal: React.FC<SetBudgetModalProps> = ({
  isVisible,
  onClose,
  onSave,
  budgetItem,
}) => {
  const [newTotal, setNewTotal] = useState("");

  React.useEffect(() => {
    if (budgetItem) {
      setNewTotal(budgetItem.total.toString());
    }
  }, [budgetItem]);

  const handleSave = () => {
    const newTotalNumber = parseFloat(newTotal);
    if (!isNaN(newTotalNumber)) {
      onSave(newTotalNumber);
    }
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isVisible}
      onRequestClose={onClose}
    >
      <ModalOverlay>
        <ModalContent>
          <ModalTitle>Set Budget for {budgetItem?.category}</ModalTitle>
          <Input
            value={newTotal}
            onChangeText={setNewTotal}
            keyboardType="numeric"
            placeholder="Enter new budget total"
            placeholderTextColor="#999"
          />
          <ButtonContainer>
            <CancelButton onPress={onClose}>
              <Text>Cancel</Text>
            </CancelButton>
            <SaveButton onPress={handleSave}>
              <Text>Save</Text>
            </SaveButton>
          </ButtonContainer>
        </ModalContent>
      </ModalOverlay>
    </Modal>
  );
};

export default SetBudgetModal;
