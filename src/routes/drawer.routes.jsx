import { createDrawerNavigator } from "@react-navigation/drawer";
import Home from "../screens/Home";
import Login from "../screens/Login";
import {Feather} from "@expo/vector-icons"

const Drawer = createDrawerNavigator()

export default function DrawerRoutes(){
    return(
        <Drawer.Navigator>
            <Drawer.Screen 
                name="home"
                component={Home}
                options={{
                    title:"Inicio",
                    drawerIcon:()=><Feather name="home" size={20} color="#ff6a00"/>,
                    drawerItemStyle:{backgroundColor:"red"}
                }}
            />
            <Drawer.Screen name="login" component={Login}/>
        </Drawer.Navigator>
    )
}