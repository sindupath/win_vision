import { Stack } from "expo-router";
const AuthLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: true }}>
      <Stack.Screen name="Login" />
      <Stack.Screen name="AdminLogin" />
    </Stack>
  );
};

export default AuthLayout;
