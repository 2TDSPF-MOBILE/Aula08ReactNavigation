import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "../screens/Home";
import Login from "../screens/Login";
import Servicos from "../screens/Servicos";

const Stack = createNativeStackNavigator()

export default function StackRoutes(){
    return(
        <Stack.Navigator>
            <Stack.Screen name="home" component={Home}/>
            <Stack.Screen name="login" component={Login}/>
            <Stack.Screen name="servicos" component={Servicos}/>
        </Stack.Navigator>
    )
}