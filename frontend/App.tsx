import "./global.css";

import { useEffect, useState } from "react";
import { Platform } from "react-native";
import { useFonts, Michroma_400Regular } from "@expo-google-fonts/michroma";
import { SpaceGrotesk_400Regular, SpaceGrotesk_500Medium, SpaceGrotesk_700Bold } from "@expo-google-fonts/space-grotesk";
import { NavigationContainer, DarkTheme } from "@react-navigation/native";

// Chrome theme for the navigation header and screen background (visual only).
const chromeNavTheme = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: "transparent", card: "rgba(14,15,18,0.55)", border: "#23262D", text: "#F5F5F7", primary: "#E8E8EA" },
};
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { View } from "react-native";
import ChromeBackground from "./components/ChromeBackground";
import HomeScreen from "./screens/Home";
import AppButton from "./components/Button";
import { useStore } from "./store/useStore";

import UploadScreen from "./screens/UploadScreen";
import ResultsScreen from "./screens/Results";
import HistoryScreen from "./screens/History";
import ProfileScreen from "./screens/Profile";
import LoginScreen from "./screens/Login";
import SignupScreen from "./screens/Signup";
import ProgressScreen from "./screens/Progress";
import CompareScreen from "./screens/Compare";
import GoalsScreen from "./screens/Goals";
import OnboardingScreen from "./screens/Onboarding";
import FeedbackScreen from "./screens/Feedback";
import FriendsScreen from "./screens/Friends";
import LeaderboardScreen from "./screens/Leaderboard";

const Stack = createNativeStackNavigator();

export default function App() {
  const [ready, setReady] = useState(useStore.persist.hasHydrated());
  useEffect(() => {
    const unsubscribe = useStore.persist.onFinishHydration(() => setReady(true));
    setReady(useStore.persist.hasHydrated());
    return unsubscribe;
  }, []);
  // Fonts load once here. Web never waits (system sans-serif until they arrive);
  // phones wait at most 1.5 s, inside the existing "loading saved login" pause.
  const [fontsLoaded, fontError] = useFonts({ Michroma_400Regular, SpaceGrotesk_400Regular, SpaceGrotesk_500Medium, SpaceGrotesk_700Bold });
  const [fontWaitOver, setFontWaitOver] = useState(Platform.OS === "web");
  useEffect(() => {
    const t = setTimeout(() => setFontWaitOver(true), 1500);
    return () => clearTimeout(t);
  }, []);
  const [onboarded, setOnboarded] = useState<boolean | null>(null);
  useEffect(() => {
    let active = true;
    AsyncStorage.getItem("nbn-onboarded")
      .then((value) => { if (active) setOnboarded(value === "yes"); })
      .catch(() => { if (active) setOnboarded(false); });
    return () => { active = false; };
  }, []);
  const token = useStore((s) => s.token);
  const logout = useStore((s) => s.logout);

  if (!ready || onboarded === null || !(fontsLoaded || fontError || fontWaitOver)) return null;

  return (
    <View style={{ flex: 1, backgroundColor: "#0E0F12" }}>
    <ChromeBackground />
    <NavigationContainer theme={chromeNavTheme}>
      <Stack.Navigator>
        {token == null ? (
          <>
            {!onboarded && (
              <Stack.Screen name="Onboarding" options={{ headerShown: false }}>
                {(props) => (
                  <OnboardingScreen {...props} onComplete={() => setOnboarded(true)} />
                )}
              </Stack.Screen>
            )}
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Signup" component={SignupScreen} />
          </>
        ) : (
          <Stack.Group screenOptions={{
            headerRight: () => <AppButton title="Log out" variant="secondary" onPress={logout} />,
          }}>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Upload" component={UploadScreen} />
            <Stack.Screen name="Results" component={ResultsScreen} />
            <Stack.Screen name="History" component={HistoryScreen} />
            <Stack.Screen name="Profile" component={ProfileScreen} />
            <Stack.Screen name="Progress" component={ProgressScreen} />
            <Stack.Screen name="Compare" component={CompareScreen} />
            <Stack.Screen name="Goals" component={GoalsScreen} />
            <Stack.Screen name="Feedback" component={FeedbackScreen} />
            <Stack.Screen name="Friends" component={FriendsScreen} />
            <Stack.Screen name="Leaderboard" component={LeaderboardScreen} />
          </Stack.Group>
        )}
      </Stack.Navigator>
    </NavigationContainer>
    </View>
  );
}
