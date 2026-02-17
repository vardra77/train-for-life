import { useColors } from '@/constants/theme';
import { useMemo } from 'react';
import { StyleSheet, Text } from 'react-native';

export function Header({
    text,
    style: customStyle
}) {
    const theme = useColors();
    const style = useMemo(() => createStyle(theme), [theme]);

    return (
        <Text style={[style.header, customStyle]}>{text}</Text>
    );
}

const createStyle = (theme) => StyleSheet.create({
    header: {
        color: theme.text,
        fontSize: 16,
        fontWeight: '600',
    }
});
