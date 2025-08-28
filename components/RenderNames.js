import { Text } from "react-native";

export default function RenderNames(props){
    return(
        <>
        <Text>Nome do Pet: {props.nomePet}</Text>
        <Text>Nome do Proprietario: {props.nomeProprPet}</Text>
        </>
    )
}