import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Home from "../screens/Home"
import Login from "../screens/Login"
import Servicos from "../screens/Servicos"
import {Feather} from "@expo/vector-icons"

const Tab = createBottomTabNavigator()

export default function TabRoutes(){
    return(
        <Tab.Navigator screenOptions={{headerShown:false}}>
            <Tab.Screen 
                name="home"
                component={Home}
                options={{tabBarIcon:()=><Feather name="home" color="red" size={26}/>}}            
            />  
            <Tab.Screen name="login" component={Login}/>   
            <Tab.Screen name="servicos" component={Servicos}/>     
        </Tab.Navigator>
    )
}