import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';


export default function Detalhes(props) {

    return (
        <View style={styles.container}>

            <View style={styles.headerModal}>
                <TouchableOpacity onPress={props.closeModal}>
                    <Ionicons name='arrow-back' size={25} color={'#fff'} />
                </TouchableOpacity>
                <Text style={styles.title}>Voltar</Text>
            </View>

            <View style={styles.boxSinopse}>
                <Text style={styles.titleSinopse}>{props.data.nome}</Text>
                <Text style={styles.sinopse}>{props.data.sinopse}</Text>
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'grey',
        marginLeft: 30,
        marginRight: 30,
        marginTop: 200,
        marginBottom: 200,
        borderRadius: 20
    },
    headerModal: {

        flexDirection: 'row',
        backgroundColor: 'green',
        alignSelf: 'stretch',
        borderTopRightRadius: 20,
        borderTopLeftRadius: 20,
        padding: 10

    },

    title: {
        color: '#fff',
        fontSize: 25,
        paddingLeft: 10
    },

    boxSinopse: {
        margin: 15,
    },

    sinopse: {
        color: '#fff',
        fontSize: 18
    },
    titleSinopse: {
        color: '#fff',
        fontSize: 25,
        textAlign: 'center',
        paddingBottom: 25,
        fontWeight: 'bold',
        fontStyle: 'italic'
    }
});
