import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import "../../global.css";

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    PoppinsBlack: require("../../assets/fonts/Poppins-Black.ttf"),
    PoppinsExtraBold: require("../../assets/fonts/Poppins-ExtraBold.ttf"),
    PoppinsSemiBold: require("../../assets/fonts/Poppins-SemiBold.ttf"),
    PoppinsBold: require("../../assets/fonts/Poppins-Bold.ttf"),
    PoppinsMedium: require("../../assets/fonts/Poppins-Medium.ttf"),
    PoppinsRegular: require("../../assets/fonts/Poppins-Regular.ttf"),
    PoppinsLight: require("../../assets/fonts/Poppins-Light.ttf"),
    PoppinsExtraLight: require("../../assets/fonts/Poppins-ExtraLight.ttf"),
    PoppinsThin: require("../../assets/fonts/Poppins-Thin.ttf"),
  });

  if (fontError) {
    throw fontError;
  }

  if (!fontsLoaded) {
    return null;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
