import React from 'react';
import { StatusBar } from 'react-native';
import Navigation from './src/core/routes/navigators/app_navigator';
import { Provider } from 'react-redux';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { PersistGate } from 'redux-persist/integration/react';
import { persistor, store } from '@core/state/store';
import { AppContextProvider } from './src/core/contexts/AppContext';
import './src/core/localization'; // Initialize i18n
import './src/core/config/calendar_locale';
import lightColors from '@visuals/colors';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import AppToast from '@component/AppToast';
import { KeyboardProvider } from 'react-native-keyboard-controller';

const App = () => {
  return (
    <Provider store={store}>
      <GestureHandlerRootView>
        <PersistGate loading={null} persistor={persistor}>
          <AppContextProvider>
            {/* Global Status Bar Configuration */}
            <KeyboardProvider>
              <BottomSheetModalProvider>
                <StatusBar
                  barStyle="dark-content"
                  backgroundColor={lightColors.SURFACE_VARIANT}
                  translucent={false}
                />
                <Navigation />
                <AppToast />
              </BottomSheetModalProvider>
            </KeyboardProvider>
          </AppContextProvider>
        </PersistGate>
      </GestureHandlerRootView>
    </Provider>
  );
};

export default App;
