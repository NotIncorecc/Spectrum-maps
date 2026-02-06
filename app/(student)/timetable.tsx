import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';

type EventType = 'none' | 'test' | 'assignment' | 'presentation';
type ClassStatus = 'scheduled' | 'cancelled';

interface ClassSession {
    id: string;
    subject: string;
    time: string;
    duration: string;
    location: string;
    status: ClassStatus;
    eventType: EventType;
    eventDescription?: string;
    color: string;
}

type ScheduleData = Record<string, ClassSession[]>;

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

const SCREEN_DATA: ScheduleData = {
    'Mon': [
        { id: '1', subject: 'Computer Networks', time: '09:00 AM', duration: '1h', location: 'LH-102', status: 'scheduled', eventType: 'none', color: '#3498db' },
        { id: '2', subject: 'Database Systems', time: '10:15 AM', duration: '1h', location: 'LH-105', status: 'cancelled', eventType: 'none', color: '#e74c3c' },
        { id: '3', subject: 'Cloud Computing', time: '01:00 PM', duration: '2h', location: 'Lab-3', status: 'scheduled', eventType: 'assignment', eventDescription: 'Lab Report Due', color: '#9b59b6' },
    ],
    'Tue': [
        { id: '4', subject: 'Operating Systems', time: '09:00 AM', duration: '1.5h', location: 'LH-201', status: 'scheduled', eventType: 'test', eventDescription: 'Mid-term Exam', color: '#e67e22' },
        { id: '5', subject: 'Software Eng.', time: '11:00 AM', duration: '1h', location: 'LH-101', status: 'scheduled', eventType: 'none', color: '#2ecc71' },
        { id: '6', subject: 'Mobile Dev', time: '02:00 PM', duration: '2h', location: 'Lab-1', status: 'scheduled', eventType: 'presentation', eventDescription: 'Project Pitch', color: '#f1c40f' },
    ],
    'Wed': [
        { id: '7', subject: 'Data Structures', time: '10:00 AM', duration: '1.5h', location: 'LH-104', status: 'scheduled', eventType: 'none', color: '#1abc9c' },
        { id: '8', subject: 'Algorithms', time: '01:30 PM', duration: '1.5h', location: 'LH-104', status: 'scheduled', eventType: 'none', color: '#34495e' },
    ],
    'Thu': [
        { id: '9', subject: 'AI Ethics', time: '09:00 AM', duration: '1h', location: 'Online', status: 'scheduled', eventType: 'none', color: '#95a5a6' },
    ],
    'Fri': [
        { id: '10', subject: 'Project Review', time: '10:00 AM', duration: '3h', location: 'Conf Room A', status: 'scheduled', eventType: 'none', color: '#3498db' },
    ]
};

export default function TimetableScreen() {
    const [selectedDay, setSelectedDay] = useState('Mon');

    const currentSchedule = SCREEN_DATA[selectedDay] || [];

    const getEventIcon = (type: EventType) => {
        switch (type) {
            case 'test': return 'doc.text.fill';
            case 'assignment': return 'paperplane.fill';
            case 'presentation': return 'list.bullet.clipboard.fill'; // closest match for now
            default: return 'book.fill';
        }
    };

    const getEventColor = (type: EventType, defaultColor: string) => {
        switch (type) {
            case 'test': return '#e74c3c'; // Red for exams
            case 'assignment': return '#e67e22'; // Orange for assignments
            case 'presentation': return '#9b59b6'; // Purple for presentations
            default: return defaultColor;
        }
    };

    return (
        <LinearGradient
            colors={['#f6f9fc', '#ecf0f1', '#bdc3c7']}
            style={styles.container}
        >
            <View style={styles.header}>
                <ThemedText type="title" style={styles.headerTitle}>Weekly Schedule</ThemedText>
            </View>

            {/* Day Selector */}
            <View style={styles.daySelectorContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.daySelectorContent}>
                    {DAYS.map((day) => (
                        <TouchableOpacity
                            key={day}
                            style={[styles.dayButton, selectedDay === day && styles.dayButtonActive]}
                            onPress={() => setSelectedDay(day)}
                        >
                            <ThemedText style={[styles.dayText, selectedDay === day && styles.dayTextActive]}>{day}</ThemedText>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {/* Schedule List */}
            <ScrollView contentContainerStyle={styles.listContent}>
                {currentSchedule.length === 0 ? (
                    <View style={styles.emptyState}>
                        <ThemedText>No classes scheduled for this day.</ThemedText>
                    </View>
                ) : (
                    currentSchedule.map((item) => (
                        <View key={item.id} style={[styles.card, item.status === 'cancelled' && styles.cardCancelled]}>
                            {/* Status Indicator Bar */}
                            <View style={[styles.indicatorBar, { backgroundColor: item.status === 'cancelled' ? '#95a5a6' : getEventColor(item.eventType, item.color) }]} />

                            <View style={styles.cardContent}>
                                <View style={styles.cardHeader}>
                                    <ThemedText type="subtitle" style={[styles.subject, item.status === 'cancelled' && styles.textCancelled]}>
                                        {item.subject}
                                    </ThemedText>
                                    {item.status === 'cancelled' && (
                                        <View style={styles.cancelledBadge}>
                                            <ThemedText style={styles.cancelledText}>CANCELLED</ThemedText>
                                        </View>
                                    )}
                                </View>

                                <View style={styles.detailsRow}>
                                    <IconSymbol name="calendar" size={16} color="#7f8c8d" />
                                    <ThemedText style={styles.detailText}>{item.time} ({item.duration})</ThemedText>
                                </View>

                                <View style={styles.detailsRow}>
                                    <IconSymbol name="house.fill" size={16} color="#7f8c8d" />
                                    <ThemedText style={styles.detailText}>{item.location}</ThemedText>
                                </View>

                                {/* Event Section */}
                                {item.eventType !== 'none' && item.status !== 'cancelled' && (
                                    <View style={[styles.eventContainer, { backgroundColor: getEventColor(item.eventType, 'transparent') + '20' }]}>
                                        <IconSymbol name={getEventIcon(item.eventType) as any} size={16} color={getEventColor(item.eventType, '#333')} />
                                        <ThemedText style={[styles.eventText, { color: getEventColor(item.eventType, '#333') }]}>
                                            {item.eventType.toUpperCase()}: {item.eventDescription}
                                        </ThemedText>
                                    </View>
                                )}
                            </View>
                        </View>
                    ))
                )}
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
        backgroundColor: 'transparent',
    },
    headerTitle: {
        fontSize: 28,
    },
    daySelectorContainer: {
        marginBottom: 10,
    },
    daySelectorContent: {
        paddingHorizontal: 20,
        gap: 15,
    },
    dayButton: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.7)',
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.05)',
    },
    dayButtonActive: {
        backgroundColor: '#2c3e50',
        borderColor: '#2c3e50',
    },
    dayText: {
        fontWeight: '600',
        color: '#7f8c8d',
    },
    dayTextActive: {
        color: '#fff',
    },
    listContent: {
        padding: 20,
        paddingBottom: 40,
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 12,
        marginBottom: 15,
        flexDirection: 'row',
        overflow: 'hidden',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    cardCancelled: {
        opacity: 0.7,
        backgroundColor: '#f5f5f5',
    },
    indicatorBar: {
        width: 6,
        height: '100%',
    },
    cardContent: {
        flex: 1,
        padding: 15,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    subject: {
        flex: 1,
        fontSize: 18,
    },
    textCancelled: {
        textDecorationLine: 'line-through',
        color: '#95a5a6',
    },
    cancelledBadge: {
        backgroundColor: '#e74c3c',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
        marginLeft: 10,
    },
    cancelledText: {
        color: 'white',
        fontSize: 10,
        fontWeight: 'bold',
    },
    detailsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
        gap: 8,
    },
    detailText: {
        color: '#7f8c8d',
        fontSize: 14,
    },
    eventContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 10,
        padding: 8,
        borderRadius: 6,
        gap: 8,
    },
    eventText: {
        fontWeight: 'bold',
        fontSize: 13,
    },
    emptyState: {
        alignItems: 'center',
        marginTop: 50,
        opacity: 0.5,
    }
});
