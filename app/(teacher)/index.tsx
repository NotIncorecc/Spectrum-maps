import { Link, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function TeacherDashboard() {
    const router = useRouter();

    const features = [
        { name: 'Monitor Attendance', icon: 'list.bullet.clipboard.fill', route: '/(teacher)/monitor-attendance', color: '#27ae60' },
        { name: 'Take Attendance', icon: 'camera.fill', route: '/(teacher)/take-attendance', color: '#c0392b' },
    ];

    return (
        <ScrollView style={styles.container}>
            <ThemedView style={styles.header}>
                <ThemedText type="title">Teacher Dashboard</ThemedText>
                <ThemedText>Manage your classes efficiently.</ThemedText>
            </ThemedView>

            <View style={styles.grid}>
                {features.map((feature, index) => (
                    <Link key={index} href={feature.route as any} asChild>
                        <TouchableOpacity style={styles.card}>
                            <View style={[styles.iconContainer, { backgroundColor: feature.color }]}>
                                <IconSymbol name={feature.icon as any} size={32} color="white" />
                            </View>
                            <ThemedText type="subtitle" style={styles.cardTitle}>{feature.name}</ThemedText>
                        </TouchableOpacity>
                    </Link>
                ))}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        padding: 20,
        paddingTop: 60,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        padding: 10,
        justifyContent: 'space-between',
    },
    card: {
        width: '48%',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 12,
        padding: 15,
        marginBottom: 15,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ccc',
    },
    iconContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    cardTitle: {
        textAlign: 'center',
    },
});
