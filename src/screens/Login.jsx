import { StyleSheet,Text,View } from "react-native";
 
export default function Login(){
    return(
        <View style={styles.container}>
            <Text>Olá, realize o login</Text>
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