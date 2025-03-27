import React, { useState, useEffect } from 'react';
import { SafeAreaView, StyleSheet, Text, View, FlatList, Modal } from 'react-native';

// importando API
import api from './src/services/api'; // importação do arquivo da api

// importando componentes próprios
import Filmes from './src/Filmes';

export default function App() {

  const [filmes, setFilmes] = useState([]);

  useEffect(() => {

    async function loadFilms() {
      const response = await api.get('r-api/?api=filmes');

      //console.log(response.data);
      setFilmes(response.data);
    }

    loadFilms();

  }, []);

  return (
    <SafeAreaView>
      <View style={styles.header}>
        <Text style={styles.title}>CineHome - Filmes em casa.</Text>
      </View>
      <FlatList
        data={filmes}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => <Filmes data={item} />}
      />
     

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 60,
    backgroundColor: 'green',
  },
  title: {
    fontSize: 25,
    color: '#fff'
  }
});
