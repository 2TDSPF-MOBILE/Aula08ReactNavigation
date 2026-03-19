import { StyleSheet,Text,View } from "react-native";
 
export default function Servicos(){
    return(
        <View style={styles.container}>
            <Text>Olá, conheça nossos serviços.</Text>
        </View>
    )
}
const styles = StyleSheet.create({
    container:{
        flex:1,
        alignItems:"center",
        justifyContent:"center",
        backgroundColor:"#afd4ff"
    }
})