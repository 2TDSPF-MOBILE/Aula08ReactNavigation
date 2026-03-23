import { NavigationContainer } from "@react-navigation/native";
import TabRoutes from "./src/routes/tab.routes"
import StackRoutes from "./src/routes/stack.routes";
import DrawerRoutes from "./src/routes/drawer.routes";

export default function App() {
  return (
    <NavigationContainer>
      <DrawerRoutes />
    </NavigationContainer>
  )
}