import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { AuthProvider } from './src/store/AuthContext';
import { enableScreens } from 'react-native-screens';
import { StatusBar } from 'expo-status-bar';
enableScreens();
const App: React.FC = () => {
  return (
      <AuthProvider>
        <StatusBar style="auto" />
        <AppNavigator />
      </AuthProvider>
  );
};

export default App;
