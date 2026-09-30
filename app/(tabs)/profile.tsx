import { useColors } from '@/constants/theme';
import { logUserOut } from '@/src/api/auth';
import { remove, useProfile } from '@/src/api/profile';
import { ReportDataPoint, getReport, subscribeToUpdate } from '@/src/api/scores';
import { ProfileForm } from '@/src/modals/ProfileForm';
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { BarChart } from "react-native-gifted-charts";

const placeholderData = [
    { value: 12, label: "Mon" },
    { value: 18, label: "Tue" },
    { value: 9, label: "Wed" },
    { value: 21, label: "Thu" },
    { value: 15, label: "Fri" },
    { value: 8, label: "Sat" },
    { value: 5, label: "Sun" },
];
const PLACEHOLDER_IMAGE = require('@/assets/images/icon.png');

const Profile = () => {
    const theme = useColors();
    const style = createStyle(theme);

    const [username, setUsername] = useState('');
    const [icon, setIcon] = useState('');
    const [editing, setEditing] = useState(false);
    const [workoutData, setWorkoutData] = useState<ReportDataPoint[]>([]);

    const { profile, loadingProfile } = useProfile();
    useEffect(() => {
        const load = async (current: any) => {
            if (!current) return;
            setUsername(current.Name);
            setIcon(current.Icon);

            fetchReport(current);
        }
        const fetchReport = async (current: any) => {
            const report = await getReport();
            if (!report) return;
            setWorkoutData(report);
        }

        const unsubscribe = subscribeToUpdate(() => {
            fetchReport(profile);
        });

        load(profile);

        return () => {
            unsubscribe();
        }

    }, [profile]);

    const onLogout = async() => {
        await remove();
        await logUserOut();
    }

    if (loadingProfile) {
        return (
            <View style={style.container}>
                <ActivityIndicator size="large" />
            </View>
        );
    }
    return (
        <View style={style.container}>
            <ProfileForm profile={profile} visible={editing} onClose={() => { setEditing(false) }} />
            <View style={style.iconContainer}>
                <Image style={style.userIcon} source={
                    icon !== ""
                        ? { uri: icon }
                        : PLACEHOLDER_IMAGE
                } />
                <TouchableOpacity style={style.iconEdit} onPress={() => { setEditing(true) }}>
                    <Ionicons name="pencil" style={style.pencilIcon} />
                </TouchableOpacity>
            </View>
            <View style={style.infoContainer}>
                <Text style={style.usernameText}>{username} <TouchableOpacity onPress={onLogout} style={style.logoutButton}>
                    <Ionicons name="exit-outline" style={style.logoutIcon} />
                </TouchableOpacity></Text>

                <View style={style.chartContainer}>
                    <BarChart
                        data={workoutData}
                        barWidth={24}
                        frontColor="#4F46E5"
                        roundedTop
                        roundedBottom
                        isAnimated
                        animationDuration={800}
                        yAxisThickness={0}
                        xAxisThickness={0}
                        hideRules
                        xAxisLabelTextStyle={{
                            color: "#9CA3AF",
                            fontSize: 12,
                        }}
                        yAxisTextStyle={{
                            color: "#9CA3AF",
                            fontSize: 12,
                        }}
                        spacing={20}
                        initialSpacing={10}
                        showValuesAsTopLabel
                        topLabelTextStyle={{
                            color: "#111827",
                            fontWeight: "600",
                            fontSize: 12,
                        }}
                        noOfSections={5}
                        maxValue={25}
                        height={220}
                    />
                </View>
            </View>
        </View>
    )
}

const createStyle = (theme: any) => StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-start',
        backgroundColor: theme.background,
    },
    logoutButton: {
        width: 40,
        height: 40,
        alignSelf: 'center',
        alignItems: 'center'
    },
    logoutIcon: {
        color: '#ffff',
        fontSize: 40
    },
    iconContainer: {
        width: '100%',
        marginTop: 130
    },
    iconEdit: {
        backgroundColor: theme.button,
        width: 60,
        height: 60,
        position: 'absolute',
        alignSelf: 'center',
        borderRadius: 90,
        marginTop: 125,
        marginLeft: 125
    },
    pencilIcon: {
        color: 'white',
        fontSize: 37,
        alignSelf: 'center',
        marginTop: 12
    },
    userIcon: {
        width: 175,
        height: 175,
        borderRadius: 90,
        borderColor: 'white',
        borderWidth: 2,
        alignSelf: 'center',
    },
    infoContainer: {
        width: '100%',
        marginTop: 40
    },
    usernameText: {
        color: theme.text,
        fontSize: 45,
        fontWeight: 'bold',
        alignSelf: 'center',
    },
    chartContainer: {
        width: '95%',
        alignSelf: 'center',
        borderRadius: 20,
        borderColor: '#ffffff70',
        borderWidth: 2,
        padding: 10,
        marginTop: 30
    }
})

export default Profile;