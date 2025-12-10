import React, { useContext } from 'react';
import { View, Text, Button } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Assurez-vous que ces fichiers existent ou ajustez les chemins
import AppBar from './components/AppBar'; 
import AuthProvider, { AuthContext } from './context/AuthContext'; 
// import LoginScreen from "./screens/LoginScreen"; // Si vous avez un fichier séparé, décommentez ceci

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// --- 1. Écrans Existants ---
function HomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>🏠 Écran d'accueil</Text>
      <Button
        title="Aller aux détails"
        onPress={() => navigation.navigate('Details', { id: 42 })}
      />
    </View>
  );
}

function DetailsScreen({ route }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>📄 Écran de détails</Text>
      {route.params && <Text>ID reçu : {route.params.id}</Text>}
    </View>
  );
}

function SettingsScreen() {
  const { logout } = useContext(AuthContext); // Exemple d'utilisation du contexte pour se déconnecter
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ marginBottom: 20 }}>⚙️ Paramètres</Text>
      <Button title="Se déconnecter" onPress={logout} color="red" />
    </View>
  );
}

// --- 2. Nouvel Écran de Login (Si vous n'en avez pas encore) ---
function LoginScreen() {
  const { login } = useContext(AuthContext); // On récupère la fonction login du contexte
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ marginBottom: 20 }}>🔒 Veuillez vous connecter</Text>
      <Button title="Se connecter" onPress={() => login('user_token_abc')} />
    </View>
  );
}

// --- 3. Navigation Interne (Une fois connecté) ---
function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Accueil" component={HomeScreen} />
      <Stack.Screen name="Details" component={DetailsScreen} />
    </Stack.Navigator>
  );
}

// C'était votre "App" avant, maintenant c'est la partie "Authentifiée"
function MainApp() {
  return (
    <>
      <AppBar />
      <Tab.Navigator screenOptions={{ headerShown: false }}>
        <Tab.Screen name="Maison" component={HomeStack} />
        <Tab.Screen name="Paramètres" component={SettingsScreen} />
      </Tab.Navigator>
    </>
  );
}

// --- 4. Le Navigateur Racine (Logique de choix) ---
function RootNavigator() {
  const { user, isLoading } = useContext(AuthContext);

  // Optionnel : Afficher un chargement pendant la vérification du token
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Chargement...</Text>
      </View>
    );
  }

  // Si user existe -> MainApp, Sinon -> LoginScreen
  return user ? <MainApp /> : <LoginScreen />;
}

// --- 5. Application Globale ---
export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </AuthProvider>
  );
}