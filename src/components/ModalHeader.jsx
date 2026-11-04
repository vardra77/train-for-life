import { useColors } from '@/constants/theme';
import { useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export function ModalHeader({
    title,
    onClose
}) {
    const theme = useColors();
    const style = useMemo(() => createStyle(theme), [theme]);

    return (
        <>
            <View style={style.topBar}>
                <Text style={style.header}>{title}</Text>
                <TouchableOpacity onPress={onClose} style={style.closeButton}>
                    <Text style={style.closeBtnText}>Close</Text>
                </TouchableOpacity>
            </View>
            <View style={style.divider} />
        </>
    );
}

const createStyle = (theme) => StyleSheet.create({
    topBar: {
        height: 60,
        paddingHorizontal: 100,
        width: '100%',
    },
    header: {
        width: '100%',
        color: theme.text,
        fontSize: 24,
        position: 'absolute',
        fontWeight: 'bold',
        marginTop: 15,
        marginLeft: 15
    },
    closeButton: {
        width: 90,
        marginLeft: 170,
        height: '100%',
    },
    closeBtnText: {
        color: theme.tint,
        fontSize: 22,
        alignSelf: 'flex-end',
        fontWeight: 'bold',
        marginTop: 18,
    },
    divider: {
        width: '100%',
        height: 2,
        backgroundColor: '#c4c4c49a',
    }
});
