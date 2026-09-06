import { useColors } from '@/constants/theme';
import { format } from '@/src/api/scores';
import { ModalHeader } from "@/src/components/ModalHeader";
import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { FlatList, Modal, StyleSheet, Text, View } from "react-native";

const dummyData = [
    {
        Value: '20',
        User: '2jwadawidj',
        Icon: '',
        Notes: ''
    }
]
const PLACEHOLDER_IMAGE = require('@/assets/images/icon.png');

export function ScoreViewer({ visible, scores, onClose }) {
    const theme = useColors();
    const style = createStyle(theme);

    // Variables
    const [scoreList, setScoreList] = useState([]);
    useEffect(
        () => {
            const formateScores = async () => {
                const result = await format(scores);
                setScoreList(result);
            }

            formateScores();
        }
    )

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={style.container}>
                <ModalHeader title={"Scores"} onClose={onClose} />
                <View style={style.userInputCont}>
                    <FlatList
                        data={scoreList}
                        renderItem={
                            ({ item }) =>
                                <View style={style.scoreContents}>
                                    <Image
                                        style={style.userIcon}
                                        source={item.icon ? { uri: item.icon } : PLACEHOLDER_IMAGE}
                                        cachePolicy="memory-disk"
                                    />
                                    <View style={style.infoContainer}>
                                        <Text style={style.userTitle}>{item.name}</Text>
                                        <Text style={style.userNotes}>"{item.notes}"</Text>
                                    </View>
                                    <View style={style.infoContainer}>
                                        <Text style={style.userScore}>{item.score}</Text>
                                        <Text style={style.scoreUnits}>Rounds</Text>
                                    </View>
                                </View>
                        }
                        keyExtractor={item => item.id}
                    />
                </View>
            </View>
        </Modal>
    );
}

const createStyle = (theme) => StyleSheet.create({
    container: {
        backgroundColor: theme.background,
        height: '100%',
        width: '100%',
        paddingTop: 40,
        zIndex: 2,
    },
    userInputCont: {
        width: '90%',
        height: 'auto',
        alignSelf: 'center',
        marginTop: 30,
        borderRadius: 10,
        paddingVertical: 10,
        flexDirection: 'column',
    },
    pageToggle: {
        marginBottom: 75
    },
    scoreContents: {
        backgroundColor: theme.background,
        flexDirection: 'row',
        width: '100%',
        height: 90,
        borderRadius: 50,
        borderWidth: 1,
        borderColor: theme.text,
        alignItems: 'center',
        marginBottom: 20
    },
    infoContainer: {
        flexDirection: 'column',
        marginLeft: 10,
        marginBottom: 10
    },
    userTitle: {
        color: theme.text,
        fontSize: 25,
        fontWeight: 'bold',
        alignSelf: 'flex-start',
    },
    userNotes: {
        color: theme.text,
        fontSize: 20,
        fontStyle: 'italic',
        alignSelf: 'flex-start',
    },
    userIcon: {
        width: 80,
        height: 80,
        borderRadius: 40,
        marginLeft: 5
    },
    userScore: {
        color: theme.text,
        fontSize: 40,
        fontWeight: 'bold',
        alignSelf: 'center'
    },
    scoreUnits: {
        color: theme.text,
        fontSize: 15,
        fontWeight: 'bold',
        alignSelf: 'center'
    }
});