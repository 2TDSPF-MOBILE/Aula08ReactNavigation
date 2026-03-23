import { StyleSheet,Text,View,Button } from "react-native";
 
export default function Home({navigation}){
   
    return(
        <View style={styles.container}>
            <Text>Olá, bem-vindo a tela inicial</Text>
            <Button 
                title="Ir p/ tela de Login"
                onPress={()=>navigation.navigate("login")}
            />
            <Button title="Ir p/ tela de Serviços"
                onPress={()=>navigation.navigate("servicos")}
            />
        </View>
    )
}
const styles = StyleSheet.create({
    container:{
        flex:1,
        alignItems:"center",
        justifyContent:"center",
        backgroundColor:"#f3a5a5"
    }
})