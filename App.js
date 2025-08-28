import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, Image, TextInput, Button } from 'react-native';
import RenderNames from './components/RenderNames';

export default function App() {
  const[nomePet,setNomePet]=useState('')
  const[nomeProprPet,setNomeProprPet]=useState('')
  const[mostrarDados,setMostrarDados]=useState(false)
  return (
    <View style={styles.container}>
      <Image
      style={styles.image} 
      source={require('./assets/images.jpg')}
      />
      <TextInput
        style={styles.input}
        placeholder='Digite o nome do pet'
        autoCapitalize='words'
        maxLength={30}
        onChangeText={(value)=>setNomePet(value)}
      />
      <TextInput
        style={styles.input}
        placeholder='Digite o nome do proprietario do pet'
        autoCapitalize='words'
        maxLength={30}
        onChangeText={(value)=>setNomeProprPet(value)}
      />
      <Button
        title='Clique aqui para enviar'
        color='green'
        onPress={()=>setMostrarDados(true)}
      />

      {mostrarDados? <RenderNames nomePet={nomePet} nomeProprPet={nomeProprPet}/>:<Text>Formulario não enviado</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image:{
    resizeMode: 'center',
    width: 250
  },
  input:{
    backgroundColor: 'lightgrey',
    height: 50,
    fontSize:15,
    width: 300,
    borderRadius:20,
    paddingLeft:15,
    marginTop: 10
  }
});
