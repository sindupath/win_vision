import { Tabs } from "expo-router";

const TabLayout = () => {
  return (
    <Tabs>
      <Tabs.Screen name="Home" />
      <Tabs.Screen name="Sales" />
      <Tabs.Screen name="Stock" />
      <Tabs.Screen name="Upload" />
    </Tabs>
  );
};

export default TabLayout;
