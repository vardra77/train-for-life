import { useColors } from '@/constants/theme';
import { useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import {
    BarIndicator
} from 'react-native-indicators';

export function Button({
    onPress,
    text,
    visible = true,
    customStyle = {}
}) {
    const theme = useColors();
    const style = useMemo(() => createStyle(theme), [theme]);

    if (!visible) {
        return <BarIndicator style={style.button} color={theme.text} />;
    }

    return (
        <TouchableOpacity onPress={onPress} style={[style.button, customStyle]}>
            <Text style={style.buttonText}>{text}</Text>
        </TouchableOpacity>
    );

}

const createStyle = (theme) => StyleSheet.create({
    button: {
        width: '90%',
        height: 60,
        alignSelf: 'center',
        marginTop: 20,
        borderRadius: 15,
        backgroundColor: '#3c3b3bff',
        justifyContent: 'center',
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 24,
        alignSelf: 'center'
    }
});
