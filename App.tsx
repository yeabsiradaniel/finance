import React from 'react';
import { AppThemeProvider } from './src/context/ThemeContext';
import { DataProvider } from './src/context/DataContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <AppThemeProvider>
      <DataProvider>
        <AppNavigator />
      </DataProvider>
    </AppThemeProvider>
  );
}

