import React from 'react';
import Navigation from './src/core/routes/navigators/app_navigator';
import { Provider } from 'react-redux';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { PersistGate } from 'redux-persist/integration/react';
import { persistor, store } from '@core/state/store';
import { AppContextProvider } from './src/core/contexts/AppContext';
import './src/core/localization'; // Initialize i18n

const App = () => {
  return (
    <Provider store={store}>
      <GestureHandlerRootView style={{flex:1}}>
        <PersistGate loading={null} persistor={persistor}>
          <AppContextProvider>
            <Navigation />
          </AppContextProvider>
        </PersistGate>
      </GestureHandlerRootView>
    </Provider>
  );
};

export default App;