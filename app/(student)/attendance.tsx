import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';

interface DailyAttendance {
    date: number; // day of month
    dayName: string;
    lectureTotal: number;
    lectureAttended: number;
    labTotal: number;
    labAttended: number;
}

// Mock Data Analysis
// Green: All attended.
// Red: None attended.
// Yellow: Partial attended.
// If total classes = 0, maybe grey?

const generateMockData = (): DailyAttendance[] => {
    const data: DailyAttendance[] = [];
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    // Generating a month of data (e.g., 30 days)
    for (let i = 1; i <= 30; i++) {
        const dayIndex = i % 7;
        const isWeekend = dayIndex === 0 || dayIndex === 6;

        // Randomly assign totals
        let l_total = isWeekend ? 0 : Math.floor(Math.random() * 4); // 0-3 lectures
        let lab_total = isWeekend ? 0 : (Math.random() > 0.8 ? 1 : 0); // Occasional lab

        // Randomly assign attended
        let l_attended = l_total > 0 ? Math.floor(Math.random() * (l_total + 1)) : 0;
        let lab_attended = lab_total > 0 ? Math.floor(Math.random() * (lab_total + 1)) : 0;

        data.push({
            date: i,
            dayName: days[dayIndex],
            lectureTotal: l_total,
            lectureAttended: l_attended,
            labTotal: lab_total,
            labAttended: lab_attended,
        });
    }
    return data;
};

const ATTENDANCE_DATA = generateMockData();

export default function AttendanceScreen() {

    const getStatusColor = (item: DailyAttendance) => {
        const totalClasses = item.lectureTotal + item.labTotal;
        const totalAttended = item.lectureAttended + item.labAttended;

        if (totalClasses === 0) return 'rgba(255,255,255,0.1)'; // No class day

        if (totalAttended === 0) return '#e74c3c'; // Red (None)
        if (totalAttended === totalClasses) return '#2ecc71'; // Green (All)
        return '#f1c40f'; // Yellow (Partial)
    };

    const getEncodedString = (item: DailyAttendance) => {
        const parts = [];
        if (item.lectureTotal > 0) {
            parts.push(`${item.lectureAttended}/${item.lectureTotal} Lec`);
        }
        if (item.labTotal > 0) {
            parts.push(`${item.labAttended}/${item.labTotal} Lab`);
        }

        if (parts.length === 0) return 'No Classes';
        return parts.join(', ');
    };

    return (
        <LinearGradient
            colors={['#A8E6CF', '#DCEDC1', '#2C3E50']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.container}
        >
            <View style={styles.header}>
                <ThemedText type="title" style={styles.headerTitle}>Attendance Record</ThemedText>
                <ThemedText style={styles.headerSubtitle}>October 2023</ThemedText>
            </View>

            <ScrollView contentContainerStyle={styles.gridContainer}>
                {ATTENDANCE_DATA.map((item) => {
                    const statusColor = getStatusColor(item);
                    const isNoClass = item.lectureTotal + item.labTotal === 0;

                    return (
                        <View key={item.date} style={styles.dayRow}>
                            {/* Date Box */}
                            <View style={[styles.dateBox, { backgroundColor: statusColor }]}>
                                <ThemedText style={styles.dateText}>{item.date}</ThemedText>
                                <ThemedText style={styles.dayNameText}>{item.dayName}</ThemedText>
                            </View>

                            {/* Status Text */}
                            <View style={[styles.statusBox, isNoClass && styles.statusBoxNoClass]}>
                                <ThemedText style={[styles.statusText]}>
                                    {getEncodedString(item)}
                                </ThemedText>
                            </View>
                        </View>
                    );
                })}
            </ScrollView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        paddingTop: 60,
        paddingHorizontal: 20,
        paddingBottom: 20,
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 28,
        color: '#fff',
        fontWeight: 'bold',
        textShadowColor: 'rgba(0,0,0,0.2)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
    },
    headerSubtitle: {
        color: 'rgba(255,255,255,0.8)',
        marginTop: 5,
        fontSize: 18,
    },
    gridContainer: {
        padding: 20,
        paddingBottom: 40,
    },
    dayRow: {
        flexDirection: 'row',
        marginBottom: 10,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 12,
        overflow: 'hidden',
    },
    dateBox: {
        width: 60,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 15,
    },
    dateText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff', // Or dark if bg is light, but white usually works on green/red/yellow with shadow
        textShadowColor: 'rgba(0,0,0,0.3)',
        textShadowRadius: 2,
    },
    dayNameText: {
        fontSize: 10,
        color: 'rgba(255,255,255,0.9)',
        textTransform: 'uppercase',
        textShadowColor: 'rgba(0,0,0,0.3)',
        textShadowRadius: 2,
    },
    statusBox: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 20,
    },
    statusBoxNoClass: {
        opacity: 0.5,
    },
    statusText: {
        fontSize: 16,
        color: '#fff',
        fontWeight: '600',
    }
});
