import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export const Home = () => {
    const [text, setText] = useState("");
    const [list, setList] = useState<string[]>([])

    const addNaLista = () => {
        setList([...list, text])
    }

    console.log('O texto que está na lista é:', list)

    return (
        <View style={styles.container}>
            <TextInput 
            onChangeText={setText}
            value={text}
            style={styles.styleInput} />
            {
                list.map((item) => {
                    return (
                        <Text>{item}</Text>
                    )
                })
            }

            <TouchableOpacity onPress={addNaLista} style={styles.styleButton}>

            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        paddingTop: 50
    },
    styleInput: {
        height: 50,
        width: '100%',
        borderWidth: 1,
        borderRadius: 8
    },
    styleButton: {
        height: 50,
        width: '100%',
        backgroundColor: 'blue',
        borderRadius: 8,
        position: 'absolute',
        bottom: 20,
        left: 24
    }
})