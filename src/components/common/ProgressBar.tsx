import React from "react";
import styled from "styled-components/native";

const ProgressBarContainer = styled.View`
  height: 10px;
  width: 100%;
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: 5px;
  overflow: hidden;
`;

const ProgressFill = styled.View<{ progress: number }>`
  height: 100%;
  width: ${(props) => props.progress}%;
  background-color: ${({ theme }) => theme.colors.primary};
`;

interface ProgressBarProps {
  progress: number; // A number between 0 and 100
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
  const clampedProgress = Math.max(0, Math.min(100, progress));

  return (
    <ProgressBarContainer>
      <ProgressFill progress={clampedProgress} />
    </ProgressBarContainer>
  );
};
