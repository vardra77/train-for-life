import { useColors } from '@/constants/theme';
import { getUserID } from '@/src/api/auth';
import * as cache from '@/src/api/cache';
import { format, getIDFromName } from '@/src/api/classes';
import { useProfile } from '@/src/api/profile';
import { getScoresByWorkout, Score } from '@/src/api/scores';
import { getByDate, Workout } from '@/src/api/workouts';
import { Button } from "@/src/components/Button";
import { DropDown } from '@/src/components/DropDown';
import { ClassForm } from '@/src/modals/ClassForm';
import { ScoreViewer } from '@/src/modals/ScoreViewer';
import { WorkoutForm } from "@/src/modals/WorkoutForm";
import { hasValue } from '@/src/utils/ArrayUtils';
import { formatDate, moveDate } from '@/src/utils/DateUtils';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import DateTimePickerModal from "react-native-modal-datetime-picker";
//TODO rewrite some of the useffects to be more streamlined!!!
const Spacer = ({ height = 16 }) => <View style={{ height }} />
const Workouts = () => {
    const theme = useColors();
    const style = createStyle(theme);
    const today = new Date();
    const endOfyear = new Date(today.getFullYear(), 11, 31);

    // Variables
    const [date, setDate] = useState<Date>(today);
    const [classes, setClasses] = useState<Array<{ name: string }>>([]);
    const [scores, setScores] = useState<Array<Score> | null>(null);
    const [hasLogged, setHasLogged] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);
    const [currentClass, setCurrentClass] = useState<string>("");
    const [workout, setWorkout] = useState<Workout | null>(null);

    // Modal States
    const [joining, setJoining] = useState<boolean>(false);
    const [logging, setLogging] = useState<boolean>(false);
    const [open, setOpen] = useState<boolean>(false);
    const [viewing, setViewing] = useState<boolean>(false);

    const onSetDate = (newDate: any) => {
        setDate(newDate);
        setOpen(false);
    }

    const { profile, loadingProfile } = useProfile();
    useEffect(() => {
        const load = async (current: any) => {
            if (!current) return;
            const formatted: any = await format(current.Classes);
            setClasses(formatted);
        }
        load(profile);
    }, [profile]);

    const openModal = () => {
        if (hasLogged) {
            setViewing(true);
        } else {
            setLogging(true);
        }
    }

    useEffect(
        () => {
            let timer: ReturnType<typeof setTimeout> | null = null;

            const fetchWorkout = async () => {
                if (timer) {
                    clearTimeout(timer);
                    timer = null;
                }

                if (currentClass == "") {
                    setWorkout(null);
                    setScores(null);
                    setHasLogged(false);
                    setLoading(false);
                    return;
                }

                setLoading(true);

                const id = getIDFromName(classes, currentClass);
                if (!id) {
                    setLoading(false);
                    return;
                }

                const data = await getByDate(date, id);
                setWorkout(data);
                if (!data) {
                    setScores(null);
                    setHasLogged(false);
                    setLoading(false);
                    return;
                }

                const scoreList = await getScoresByWorkout(data.id);
                setScores(scoreList);

                const userId = getUserID();
                if (!userId) {
                    setHasLogged(false);
                } else if (scoreList) {
                    setHasLogged(hasValue(scoreList, 'User', userId));
                } else {
                    setHasLogged(false);
                }

                setLoading(false);
            }
            const load = async (current: any) => {
                if (!current) return;
                const formatted: any = await format(current.Classes);
                setClasses(formatted);
            }
            const unsubscribeWrkts = cache.listen("wrktsPage", "Workouts", () => {
                fetchWorkout();
            });
            const unsubscribeScores = cache.listen("wrktsPage", "Scores", () => {
                fetchWorkout(); //todo make it manually set the has logged based on if score data = workoutId of current
            });
            const unsubscribeClasses = cache.listen("wrktsPage", "Classes", async () => {
                load(profile);
            });

            fetchWorkout();

            return () => {
                if (timer) {
                    clearTimeout(timer);
                }
                unsubscribeWrkts();
                unsubscribeClasses();
                unsubscribeScores();
            }
        },
        [date, currentClass, classes]
    )
    if (loadingProfile) {
        return (
            <View style={style.container}>
                <ActivityIndicator size="large" />
            </View>
        );
    }
    return (
        <>
            <View style={style.container}>
                {/*TODO ADD A MODAL MANAGER*/}
                {joining && <ClassForm classes={classes} visible={joining} onClose={() => setJoining(false)} />}
                {logging && (
                    <WorkoutForm
                        visible={logging}
                        onClose={() => { setLogging(false); setDate(date); }}
                        data={workout}
                        date={date}
                        classId={getIDFromName(classes, currentClass)}
                    />
                )}
                {viewing && <ScoreViewer visible={viewing} onClose={() => setViewing(false)} scores={scores} />}
                {open && (
                    <DateTimePickerModal
                        isVisible={open}
                        mode="date"
                        date={date}
                        maximumDate={endOfyear}
                        onConfirm={onSetDate}
                        onCancel={() => setOpen(false)}
                    />
                )}

                <View style={style.classListCont}>
                    <DropDown
                        placeholderText='Select a Class'
                        items={classes}
                        onUpdate={(selected?: string) => { setCurrentClass(selected ?? ''); }}
                    />
                    <TouchableOpacity style={style.classButton} onPress={() => setJoining(true)}>
                        <Ionicons style={style.cBtnText} name='add-circle-sharp' />
                        <Text style={style.cBtnText}> Manage Classes</Text>
                    </TouchableOpacity>
                </View>
                <View style={style.divider} />
                <View style={style.dateContainer}>
                    {/* Left Arrow */}
                    <TouchableOpacity style={[style.arrowButton, { alignSelf: 'flex-start' }]} onPress={() => { setDate(moveDate(date, -1)) }}>
                        <Ionicons size={60} style={style.arrowIcon} color={'white'} name="chevron-back-outline" />
                    </TouchableOpacity>

                    <Pressable
                        style={style.dateSelector}
                        onLongPress={() => setOpen(true)}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }} // Added
                    >
                        <Text style={style.dateLabel}>{formatDate(date)}</Text>
                    </Pressable>

                    {/* Right Arrow */}
                    <TouchableOpacity style={[style.arrowButton, { alignSelf: 'flex-end' }]} onPress={() => { setDate(moveDate(date, 1)) }}>
                        <Ionicons size={60} style={style.arrowIcon} color={'white'} name="chevron-forward-outline" />
                    </TouchableOpacity>
                </View>
                <View style={style.workoutContainer}>
                    {
                        workout ? (
                            <ScrollView>
                                <Text style={style.workoutName}>{workout.Name}</Text>
                                <Text style={style.workoutDesc}>{workout.Description}</Text>
                                <Button visible={!loading} onPress={() => openModal()} text={hasLogged ? "View Score" : "Log Score"} />
                            </ScrollView>
                        ) : (
                            <View style={style.emptyContainer}>
                                <Text style={style.workoutDesc}>{currentClass && "No workout posted" || "No class selected"}</Text>
                                <Ionicons size={80} style={style.arrowIcon} color={'white'} name="sad-outline" />
                                {
                                    currentClass && (
                                        <Button onPress={() => { setLogging(true) }} text="Create Workout" />
                                    )
                                }
                            </View>
                        )
                    }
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
        height: 50,
        alignItems: 'center',
        width: '50%'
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
        width: '80%',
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
    },
    loadingContainer: {
        alignSelf: 'center',
        alignItems: 'center'
    },
    emptyContainer: {
        flex: 1,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    }
})

export default Workouts;