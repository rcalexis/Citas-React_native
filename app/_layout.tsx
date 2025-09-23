import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput } from 'react-native';
import 'react-native-reanimated';


import { SafeAreaView } from 'react-native-safe-area-context';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {

  const [tituloServicio, setTituloServicio] = useState('');
  const [tituloPaciente, setTituloPaciente] = useState('');

  const styles = {
    titulo: {
      fontSize:30,
      fontWeigth:'600',
      textAlign:'center',
      marginTop:30

    }
  }

  const styless = StyleSheet.create({
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
});

const onpress=() => {console.log("diste click al buton");}

  return (
    <> 
    <SafeAreaView>
      <Text style ={styles.titulo}> Hola mundo</Text>
        {/* <Button title="Mostral modal"></Button> */}

      <Text style={styles.titulo}> Titulo del servicio</Text>
      <TextInput
        style={styless.input}
        placeholder="titulo del servicio"
        value={tituloServicio} 
        onChangeText={setTituloServicio} 
      />


      <Text style={styles.titulo}>Titulo del paciente</Text>
        <TextInput
        style={styless.input}
        placeholder="titulo del paciente"
        value={tituloPaciente}
        onChangeText={setTituloPaciente}
        />


        <Pressable onPress={onpress}>
          <Text>Nueva cita</Text>
        </Pressable>

{/* 
        vamos a buscar un componete en el que sea un imput 
        crear titulo servicio e input del servicio 
        crear titulo paciente e input del paciente  */}        
    </SafeAreaView>
    
    </>

  );
}
