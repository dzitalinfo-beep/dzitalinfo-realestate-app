import { Drawer } from 'expo-router/drawer';
import { Sidebar } from '../components/layout/Sidebar';

export default function RootLayout() {
  return (
    <Drawer
      drawerContent={(props) => <Sidebar {...props} />}
      screenOptions={{ headerShown: false }}
    />
  );
}
