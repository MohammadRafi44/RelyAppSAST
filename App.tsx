import React from 'react';
import { StatusBar } from 'react-native';
import Navigation from './src/core/routes/navigators/app_navigator';
import { Provider } from 'react-redux';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { PersistGate } from 'redux-persist/integration/react';
import { persistor, store } from '@core/state/store';
import { AppContextProvider } from './src/core/contexts/AppContext';
import './src/core/localization'; // Initialize i18n
import lightColors from '@visuals/colors';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import AppToast from '@component/AppToast';

const App = () => {
  return (
    <Provider store={store}>
      <GestureHandlerRootView>
        <PersistGate loading={null} persistor={persistor}>
          <AppContextProvider>
            {/* Global Status Bar Configuration */}
            <BottomSheetModalProvider>
              <StatusBar
                barStyle="dark-content"
                backgroundColor={lightColors.BLACK}
                translucent={false}
              />
              <Navigation />
              <AppToast />
            </BottomSheetModalProvider>
          </AppContextProvider>
        </PersistGate>
      </GestureHandlerRootView>
    </Provider>
  );
};

export default App;
