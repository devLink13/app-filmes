import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Modal } from 'react-native';

import Detalhes from '../Detalhes';


export default function Filmes({ data }) {

    const [modal, setModal] = useState(false);

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.titulo}>{data.nome}</Text>
                <Image
                    source={{ uri: data.foto }}
                    style={styles.capa}
                />

                <View style={styles.areaBtn}>
                    <TouchableOpacity style={styles.botao} onPress={() => setModal(true)}>
                        <Text style={styles.buttonText}>Ler mais</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <Modal visible={modal} animationType='slide' transparent={true}>
                <Detalhes closeModal={() => setModal(false)} data={data} />
            </Modal>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },

    card: {
        margin: 15,
        backgroundColor: '#fff',
        shadowColor: '#000',
        shadowOffset: { width: 1, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 5,
        marginBottom: 50
    },
    capa: {
        height: 250,
        width: '100%',
        zIndex: 2,
    },
    titulo: {
        padding: 15,
        fontSize: 20,
        fontWeight: '600'
    },
    areaBtn: {
        alignItems: 'flex-end',
        marginTop: -50,
        zIndex: 9,
    },
    buttonText: {
        fontSize: 18,
        color: '#fff',
        paddingRight: 20,
        paddingLeft: 15,
        fontWeight: '500'
    },
    botao: {
        backgroundColor: 'green',
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderTopLeftRadius: 8,
        borderBottomLeftRadius: 8,

    }
});