/**
 * Dots and Boxes - React Native
 * @format
 */

import React, { Suspense, lazy, useState } from 'react';
import { ActivityIndicator, StatusBar, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { MainScreen } from './src/screens/MainScreen';
import { LocalSetupScreen } from './src/screens/LocalSetupScreen';
import { GameScreen } from './src/screens/GameScreen';
import type { GameMode, GridSize } from './src/types';
import { colors } from './src/theme';

const MultiplayerScreen = lazy(() =>
  import('./src/screens/MultiplayerScreen').then((m) => ({ default: m.MultiplayerScreen }))
);

function App() {
  const [mode, setMode] = useState<GameMode | null>(null);
  const [localGridSize, setLocalGridSize] = useState<GridSize | null>(null);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor={colors.skyMid} />
      {mode === null ? (
        <MainScreen onSelectMode={setMode} />
      ) : mode === 'local' && localGridSize === null ? (
        <LocalSetupScreen
          onSelectSize={setLocalGridSize}
          onBack={() => setMode(null)}
        />
      ) : mode === 'local' ? (
        <GameScreen
          gridSize={localGridSize!}
          onBack={() => {
            setMode(null);
            setLocalGridSize(null);
          }}
        />
      ) : (
        <Suspense
          fallback={
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: colors.skyMid,
              }}
            >
              <ActivityIndicator size="large" color={colors.white} />
            </View>
          }
        >
          <MultiplayerScreen onBack={() => setMode(null)} />
        </Suspense>
      )}
    </SafeAreaProvider>
  );
}

export default App;
