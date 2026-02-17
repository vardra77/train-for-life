import { useColors } from '@/constants/theme';
import { Button } from "@/src/components/Button";
import { DropDown } from '@/src/components/DropDown';
import { ClassForm } from '@/src/modals/ClassForm';
import { formatDate } from '@/src/utils/DateUtils';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import DateTimePickerModal from "react-native-modal-datetime-picker";

const Workouts = () => {
    const theme = useColors();
    const style = createStyle(theme);
    const today = new Date();
    const endOfyear = new Date(today.getFullYear(), 11, 31);

    const [date, setDate] = useState(today)
    const [joining, setJoining] = useState(false);
    const [open, setOpen] = useState(false)

    const onSetDate = (newDate: any) => {
        setDate(newDate);
        setOpen(false);
    }

    //const { initializing } = useState(true);
    //const { formatted, loadingProfile } = use();

    //if (initializing || loadingProfile) {
    //  return (
    //   <View style={style.container}>
    //     <ActivityIndicator size="large" />
    //</View>
    //);
    //}
    return (
        <>
            <View style={style.container}>
                <ClassForm visible={joining}  onClose={() => setJoining(false)} />
                <DateTimePickerModal
                    isVisible={open}
                    mode="date"
                    minimumDate={today}
                    maximumDate={endOfyear}
                    onConfirm={onSetDate}
                    onCancel={() => (setOpen(false))}
                />
                <View style={style.classListCont}>
                    <DropDown
                        placeholderText='Select a Class'
                    />
                    <TouchableOpacity style={style.classButton} onPress={() => setJoining(true)}>
                        <Ionicons style={style.cBtnText} name='add-circle-sharp' />
                        <Text style={style.cBtnText}> Add Class</Text>
                    </TouchableOpacity>
                </View>
                <View style={style.divider} />
                <View style={style.dateContainer}>
                    {/* Left Arrow */}
                    <TouchableOpacity style={[style.arrowButton, { alignSelf: 'flex-start' }]}>
                        <Ionicons size={60} style={style.arrowIcon} color={'white'} name="chevron-back-outline" />
                    </TouchableOpacity>

                    <Pressable style={style.dateSelector} onLongPress={() => { setOpen(true) }}>
                        <Text style={style.dateLabel}>{formatDate(date)}</Text>
                    </Pressable>

                    {/* Right Arrow */}
                    <TouchableOpacity style={[style.arrowButton, { alignSelf: 'flex-end' }]}>
                        <Ionicons size={60} style={style.arrowIcon} color={'white'} name="chevron-forward-outline" />
                    </TouchableOpacity>
                </View>
                <View style={style.workoutContainer}>
                    <ScrollView>
                        <Text style={style.workoutName}>Workout Name</Text>
                        <Text style={style.workoutDesc}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. </Text>
                        <Button onPress={() => { }} text="Log Score" />
                    </ScrollView>
                </View>
            </View>
        </>
    )
}

const createStyle = (theme: any) => StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-start',
        backgroundColor: theme.background,
    },
    dateContainer: {
        width: '100%',
        height: 80,
        alignSelf: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    arrowButton: {
        width: 70,
        height: '100%',
    },
    arrowIcon: {
        color: theme.icon,
        alignSelf: 'center',
        marginTop: 10,
    },
    dateLabel: {
        fontSize: 40,
        fontWeight: 'bold',
        color: theme.text,
        alignSelf: 'center',
    },
    dateSelector: {
        alignSelf: 'center',
        height: 50
    },
    workoutContainer: {
        width: '95%',
        height: 350,
        marginTop: 50,
        backgroundColor: '#25252588',
        alignSelf: 'center',
        borderRadius: 20,
        overflow: 'hidden',
        paddingBottom: 20
    },
    workoutName: {
        color: '#ffff',
        fontWeight: 'bold',
        fontSize: 40,
        marginLeft: 20,
        marginTop: 20,
    },
    workoutDesc: {
        color: '#ffff',
        fontWeight: 'bold',
        fontSize: 30,
        lineHeight: 40,
        marginLeft: 20,
        marginTop: 20,
    },
    logButton: {
        width: '50%',
        height: 50,
        alignSelf: 'center',
        marginTop: 20,
        borderRadius: 15,
        backgroundColor: '#3c3b3bff'
    },
    logButtonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 24,
        marginTop: 6,
        alignSelf: 'center'
    },
    classListCont: {
        width: "80%",
        alignSelf: 'center',
        marginTop: 120,
        marginBottom: 20
    },
    classButton: {
        alignSelf: 'center',
        flexDirection: 'row'
    },
    cBtnText: {
        color: '#ffff',
        fontSize: 25,
        fontWeight: 'bold'
    },
    divider: {
        width: '100%',
        height: 2,
        backgroundColor: '#c4c4c49a',
    }
})

export default Workouts;