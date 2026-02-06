import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';

interface DailyAttendance {
    date: number; // day of month
    dayName: string;
    lectureTotal: number;
    lectureAttended: number;
    labTotal: number;
    labAttended: number;
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const generateMockData = (monthIndex: number): DailyAttendance[] => {
    const data: DailyAttendance[] = [];
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const daysInMonth = new Date(2023, monthIndex + 1, 0).getDate();

    for (let i = 1; i <= daysInMonth; i++) {
        const dayIndex = new Date(2023, monthIndex, i).getDay();
        const isWeekend = dayIndex === 0 || dayIndex === 6;

        let l_total = isWeekend ? 0 : Math.floor(Math.random() * 4);
        let lab_total = isWeekend ? 0 : (Math.random() > 0.8 ? 1 : 0);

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

export default function AttendanceScreen() {
    const [currentMonthIndex, setCurrentMonthIndex] = useState(9); // October default

    const attendanceData = generateMockData(currentMonthIndex);

    const handlePrevMonth = () => {
        setCurrentMonthIndex((prev) => (prev - 1 + 12) % 12);
    };

    const handleNextMonth = () => {
        setCurrentMonthIndex((prev) => (prev + 1) % 12);
    };

    const getStatusColor = (item: DailyAttendance) => {
        const totalClasses = item.lectureTotal + item.labTotal;
        const totalAttended = item.lectureAttended + item.labAttended;

        if (totalClasses === 0) return 'rgba(255,255,255,0.05)';
        if (totalAttended === 0) return 'rgba(231, 76, 60, 0.4)'; // Red 
        if (totalAttended === totalClasses) return 'rgba(46, 204, 113, 0.4)'; // Green 
        return 'rgba(241, 196, 15, 0.4)'; // Yellow
    };

    const getEncodedString = (item: DailyAttendance) => {
        if (item.lectureTotal + item.labTotal === 0) return '-';

        let parts = [];
        if (item.lectureTotal > 0) parts.push(`L: ${item.lectureAttended}/${item.lectureTotal}`);
        if (item.labTotal > 0) parts.push(`Lb: ${item.labAttended}/${item.labTotal}`);
        return parts.join('  ');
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

                {/* Month Switcher */}
                <View style={styles.monthSwitcher}>
                    <TouchableOpacity onPress={handlePrevMonth} style={styles.arrowButton}>
                        <IconSymbol name="chevron.left.forwardslash.chevron.right" size={20} color="#fff" style={{ transform: [{ rotate: '180deg' }] }} />
                        {/* Using code icon as placeholder for arrow if standard arrow not mapped, but 'chevron.left' check needed. 
                     Checking MAPPING: 'chevron.right' is mapped. Let's use chevron.right with rotation for left, or just text < if simpler?
                     MAPPING has 'chevron.right': 'chevron-right'.
                     Let's use chevron.right and rotate it 180deg for left.
                  */}
                    </TouchableOpacity>
                    <ThemedText style={styles.monthText}>{MONTHS[currentMonthIndex]} 2023</ThemedText>
                    <TouchableOpacity onPress={handleNextMonth} style={styles.arrowButton}>
                        <IconSymbol name="chevron.right" size={24} color="#fff" />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Table Header */}
            <View style={styles.tableHeader}>
                <ThemedText style={[styles.columnHeader, styles.colDate]}>Date</ThemedText>
                <ThemedText style={[styles.columnHeader, styles.colStatus]}>Status (Attended/Total)</ThemedText>
            </View>

            <ScrollView contentContainerStyle={styles.tableContainer}>
                {attendanceData.map((item) => {
                    const statusBg = getStatusColor(item);
                    const isNoClass = item.lectureTotal + item.labTotal === 0;

                    return (
                        <View key={item.date} style={[styles.tableRow, { backgroundColor: statusBg }]}>
                            <View style={styles.colDate}>
                                <ThemedText style={styles.dateText}>{item.date}</ThemedText>
                                <ThemedText style={styles.dayNameText}>{item.dayName}</ThemedText>
                            </View>
                            <View style={styles.colStatus}>
                                <ThemedText style={[styles.statusText, isNoClass && styles.textDim]}>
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
        marginBottom: 15,
        textShadowColor: 'rgba(0,0,0,0.2)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
    },
    monthSwitcher: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 5,
    },
    arrowButton: {
        padding: 10,
    },
    monthText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#fff',
        width: 140,
        textAlign: 'center',
    },
    tableHeader: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        paddingVertical: 10,
        backgroundColor: 'rgba(0,0,0,0.1)',
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.1)',
    },
    columnHeader: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 12,
        textTransform: 'uppercase',
        fontWeight: 'bold',
    },
    tableContainer: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    tableRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.05)',
    },
    colDate: {
        width: 60,
        alignItems: 'center',
        justifyContent: 'center',
    },
    colStatus: {
        flex: 1,
        paddingLeft: 20,
        justifyContent: 'center',
    },
    dateText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#fff',
    },
    dayNameText: {
        fontSize: 10,
        color: 'rgba(255,255,255,0.8)',
        textTransform: 'uppercase',
    },
    statusText: {
        fontSize: 16,
        color: '#fff',
        fontWeight: '500',
    },
    textDim: {
        color: 'rgba(255,255,255,0.4)',
    }
});
