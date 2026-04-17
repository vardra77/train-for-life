import { useColors } from '@/constants/theme';
import { useMemo, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, TextInput, View } from 'react-native';

export function TextField({
    header,
    onChangeText = () => { },
    onSubmit = () => { },
    loading = false,
    placeholder,
    secureTextEntry,
    resetOnSubmit = false,
    editable = true,
}) {
    const theme = useColors();
    const style = useMemo(() => createStyle(theme), [theme]);
    const [value, setValue] = useState('')

    return (
        <View style={style.container}>
            <Text style={style.header}>{header}</Text>
            <TextInput
                style={style.input}
                placeholder={placeholder}
                secureTextEntry={secureTextEntry}
                placeholderTextColor="#888"
                value={value}
                editable={editable}
                onChangeText={(text) => {
                    onChangeText(text)
                    setValue(text)
                }}
                onSubmitEditing={() => {
                    onSubmit()
                    if (resetOnSubmit) {
                        setValue('')
                    }
                }}
            />
            <ActivityIndicator animating={loading} style={style.loadingIndicator} />
        </View>
    )
}

const createStyle = (theme) => StyleSheet.create({
    container: {
        backgroundColor: theme.background,
        alignSelf: 'center',
        borderRadius: 10,
        borderColor: '#3a3a3a',
        borderWidth: 2,
        justifyContent: 'center',
        width: '100%',
        height: 60,
        marginTop: 25,
        marginBottom: 50,
    },
    input: {
        width: '100%',
        height: '100%',
        color: theme.text,
        paddingLeft: 20,
        fontSize: 18,
    },
    header: {
        color: theme.text,
        position: 'absolute',
        marginBottom: 100,
        fontWeight: '600',
        fontSize: 16,
    },
    loadingIndicator: {
        position: 'absolute',
        alignSelf: 'flex-end',
        paddingRight: 25,
    }
})