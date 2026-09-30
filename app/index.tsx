import { useColors } from '@/constants/theme';
import { Button } from "@/src/components/Button";
import { AccountForm } from "@/src/modals/AccountForm";
import { useMemo, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import 'react-native-gesture-handler';
import 'react-native-reanimated';

const Onboarding = () => {
    const theme = useColors();
    const style = useMemo(() => createStyle(theme), [theme]);

    const [openModal, setOpenModal] = useState(false);
    const [isCreating, setIsCreating] = useState(true);

    function handleButton(creating: boolean) {
        setIsCreating(creating);
        setOpenModal(true);
    }

    return (
        <View style={style.container}>
            <View style={style.contents}>
                <AccountForm visible={openModal} isCreating={isCreating} onClose={() => setOpenModal(false)} />
                <Image style={style.logo} source={require('@/assets/images/logo.png')} />
                <Text style={style.titleText}>Train.  Log.  Track.</Text>

                <View style={style.buttonContainer}>
                    <Button onPress={() => { handleButton(true) }} text="Get Started" />
                    <Button onPress={() => { handleButton(false) }} text="Sign in" />
                </View>
            </View>
        </View>
    );
}

const createStyle = (theme: any) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.background,
        justifyContent: 'flex-start',
    },
    contents: {
        marginTop: 200
    },
    titleText: {
        color: theme.text,
        fontSize: 25,
        fontWeight: 'bold',
        zIndex: 2,
        alignSelf: 'center',
        marginBottom: 20,
    },
    buttonContainer: {
        width: '80%',
        alignSelf: 'center',
        height: 100,
        marginTop: 30,
        borderRadius: 10,
    },
    logo: {
        width: 300,
        height: 300,
        alignSelf: 'center'
    },
})

export default Onboarding;