import { useColors } from '@/constants/theme';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

export function Button({
    onPress,
    text,
    customStyle = {}
}) {
    const theme = useColors();
    const style = createStyle(theme);

    return (
        <TouchableOpacity onPress={onPress} style={[style.button, customStyle]}>
            <Text style={style.buttonText}>{text}</Text>
        </TouchableOpacity>
    );
}

const createStyle = (theme) => StyleSheet.create({
    button: {
        width: '100%',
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
