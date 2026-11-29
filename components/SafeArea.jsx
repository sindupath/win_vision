import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";

const SafeArea = ({ children }) => {
  return (
    <SafeAreaView>
      {children}
      <StatusBar style="dark" />
    </SafeAreaView>
  );
};

export default SafeArea;
