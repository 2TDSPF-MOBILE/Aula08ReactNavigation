import { StyleSheet,Text,View,Button } from "react-native";
 
export default function Login({navigation}){
    return(
        <View style={styles.container}>
            <Text>Olá, realize o login</Text>
            <Button title="Voltar"
                onPress={()=>navigation.goBack()}
            />
        </View>
    )
}
const styles = StyleSheet.create({
    container:{
        flex:1,
        alignItems:"center",
        justifyContent:"center",
        backgroundColor:"#aefac2"
    }
})