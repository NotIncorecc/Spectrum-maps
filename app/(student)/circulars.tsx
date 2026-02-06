import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';

type CircularType = 'General' | 'ECE';

const CIRCULARS = [
    { id: '1', title: 'Holiday Declaration', date: 'Oct 24, 2023', type: 'General', content: 'College will remain closed on Oct 25th due to...' },
    { id: '2', title: 'ECE Lab Exam Schedule', date: 'Oct 22, 2023', type: 'ECE', content: 'The practical exams for 6th Sem ECE will begin from...' },
    { id: '3', title: 'Tech Fest Registration', date: 'Oct 20, 2023', type: 'General', content: 'Register for the annual Tech Fest before...' },
    { id: '4', title: 'Guest Lecture on VLSI', date: 'Oct 18, 2023', type: 'ECE', content: 'A guest lecture by Dr. Smith on VLSI design...' },
    { id: '5', title: 'Library Due Dates', date: 'Oct 15, 2023', type: 'General', content: 'All books must be returned before end of semester...' },
];

export default function CircularsScreen() {
    const [filter, setFilter] = useState<'All' | 'General' | 'ECE'>('All');

    const filteredData = CIRCULARS.filter(item => filter === 'All' || item.type === filter);

    return (
        <LinearGradient
            colors={['#141E30', '#243B55']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.container}
        >
            <View style={styles.header}>
                <ThemedText type="title" style={styles.headerTitle}>Circulars</ThemedText>
            </View>

            {/* Filter Tabs */}
            <View style={styles.filterContainer}>
                {['All', 'General', 'ECE'].map((type) => (
                    <TouchableOpacity
                        key={type}
                        style={[styles.filterButton, filter === type && styles.filterButtonActive]}
                        onPress={() => setFilter(type as any)}
                    >
                        <ThemedText style={[styles.filterText, filter === type && styles.filterTextActive]}>{type}</ThemedText>
                    </TouchableOpacity>
                ))}
            </View>

            <ScrollView contentContainerStyle={styles.listContainer}>
                {filteredData.map((item) => (
                    <View key={item.id} style={styles.card}>
                        <View style={styles.cardHeader}>
                            <View style={[styles.badge, { backgroundColor: item.type === 'General' ? '#0ea5e9' : '#f97316' }]}>
                                <ThemedText style={styles.badgeText}>{item.type}</ThemedText>
                            </View>
                            <ThemedText style={styles.dateText}>{item.date}</ThemedText>
                        </View>
                        <ThemedText type="subtitle" style={styles.titleText}>{item.title}</ThemedText>
                        <ThemedText style={styles.excerptText} numberOfLines={2}>{item.content}</ThemedText>

                        <TouchableOpacity style={styles.readMore}>
                            <ThemedText style={styles.readMoreText}>Read More</ThemedText>
                            <IconSymbol name="chevron.right" size={16} color="#22d3ee" />
                        </TouchableOpacity>
                    </View>
                ))}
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
    },
    filterContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 20,
        gap: 10,
    },
    filterButton: {
        paddingVertical: 8,
        paddingHorizontal: 20,
        borderRadius: 20,
        backgroundColor: '#1F2937',
        borderWidth: 1,
        borderColor: '#374151',
    },
    filterButtonActive: {
        backgroundColor: '#22d3ee',
        borderColor: '#22d3ee',
    },
    filterText: {
        color: '#9CA3AF',
        fontWeight: '600',
    },
    filterTextActive: {
        color: '#0f172a',
    },
    listContainer: {
        padding: 20,
    },
    card: {
        backgroundColor: '#1E293B',
        borderRadius: 15,
        padding: 20,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#334155',
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    badge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 5,
    },
    badgeText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    dateText: {
        color: '#94a3b8',
        fontSize: 12,
    },
    titleText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 18,
        marginBottom: 5,
    },
    excerptText: {
        color: '#D1D5DB',
        fontSize: 14,
        marginBottom: 15,
    },
    readMore: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    readMoreText: {
        color: '#22d3ee',
        fontWeight: 'bold',
    }
});
