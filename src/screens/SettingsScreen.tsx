import React from "react";
import { Switch } from "react-native";
import styled from "styled-components/native";
import { Container, Title, Text } from "../components/common";
import { useTheme } from "../context/ThemeContext";

const SettingItem = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: ${({ theme }) => theme.spacing.m}px 0;
  border-bottom-width: 1px;
  border-bottom-color: ${({ theme }) => theme.colors.surface};
`;

const SettingLabel = styled(Text)`
  font-size: 16px;
`;

const SectionTitle = styled(Text)`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.subtext};
  margin-top: ${({ theme }) => theme.spacing.l}px;
  margin-bottom: ${({ theme }) => theme.spacing.s}px;
`;

const SettingsScreen = () => {
  const { theme, toggleTheme } = useTheme();
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(false);

  return (
    <Container>
      <Title>Settings</Title>

      <SectionTitle>Appearance</SectionTitle>
      <SettingItem>
        <SettingLabel>Dark Mode</SettingLabel>
        <Switch
          trackColor={{ false: "#767577", true: "#81b0ff" }}
          thumbColor={theme === "dark" ? "#f5dd4b" : "#f4f3f4"}
          ios_backgroundColor="#3e3e3e"
          onValueChange={toggleTheme}
          value={theme === "dark"}
        />
      </SettingItem>

      <SectionTitle>General</SectionTitle>
      <SettingItem>
        <SettingLabel>Enable Notifications</SettingLabel>
        <Switch
          onValueChange={() => setNotificationsEnabled((prev) => !prev)}
          value={notificationsEnabled}
        />
      </SettingItem>
      <SettingItem>
        <SettingLabel>Default Currency</SettingLabel>
        <Text>ETB</Text>
      </SettingItem>

      <SectionTitle>About</SectionTitle>
      <SettingItem>
        <SettingLabel>Version</SettingLabel>
        <Text>1.0.0</Text>
      </SettingItem>
    </Container>
  );
};

export default SettingsScreen;
