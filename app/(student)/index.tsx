import { LinearGradient } from 'expo-linear-gradient';
import { Link, useRouter } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function StudentDashboard() {
    const router = useRouter();

    const features = [
        { name: 'Timetable', icon: 'calendar', route: '/(student)/timetable', color: '#f1c40f' },
        { name: 'Notes', icon: 'book.fill', route: '/(student)/resources', color: '#9b59b6' },
        { name: 'Circulars', icon: 'doc.text.fill', route: '/(student)/circulars', color: '#3498db' },
        { name: 'Transcripts', icon: 'list.bullet.clipboard.fill', route: '/(student)/resources', color: 'rgba(255,255,255,0.8)' }, // Placeholder route
    ];

    return (
        <LinearGradient
            colors={['#A8E6CF', '#DCEDC1', '#2C3E50']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.container}
        >
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Header */}
                <View style={styles.header}>
                    <ThemedText style={styles.headerTitle}>CAMPUS COMPANION</ThemedText>
                    <ThemedText style={styles.headerSubtitle}>All-in-One Academic Hub</ThemedText>
                    <ThemedText style={styles.headerTagline}>Personalized Smart Dashboard</ThemedText>
                </View>

                {/* Attendance Card */}
                <View style={styles.attendanceCard}>
                    <LinearGradient
                        colors={['rgba(46, 204, 113, 0.8)', 'rgba(52, 152, 219, 0.8)']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.attendanceGradient}
                    >
                        <View style={styles.attendanceRow}>
                            {/* User Info (Left if needed, but per design usually distinct) - Modified to match image structure better */}

                            {/* Circular Progress (Mocked) */}
                            <View style={styles.progressContainer}>
                                <View style={styles.circle}>
                                    <ThemedText style={styles.percentageText}>92%</ThemedText>
                                    <ThemedText style={styles.attendanceLabel}>Attendance</ThemedText>
                                    <IconSymbol name="checkmark.circle.fill" size={20} color="#fff" />
                                </View>
                            </View>

                            {/* Profile Section */}
                            <View style={styles.profileSection}>
                                {/* Placeholder Avatar */}
                                <View style={styles.avatar}>
                                    <Image style={styles.avatarImage} source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} />
                                </View>
                                <ThemedText style={styles.userName}>Alex Chen</ThemedText>
                                <View style={styles.academicBadge}>
                                    <ThemedText style={styles.academicText}>ECE • Sem 6 • CGPA: 8.9</ThemedText>
                                </View>
                                <TouchableOpacity>
                                    <IconSymbol name="chevron.right" size={24} color="white" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </LinearGradient>
                </View>

                {/* Today's Schedule Card */}
                <View style={styles.glassCard}>
                    <View style={styles.cardHeader}>
                        <ThemedText style={styles.cardTitle}>TODAY</ThemedText>
                        <TouchableOpacity>
                            <IconSymbol name="list.bullet.clipboard.fill" size={20} color="white" />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.scheduleItem}>
                        <IconSymbol name="book.fill" size={20} color="#fff" style={styles.scheduleIcon} />
                        <View>
                            <ThemedText style={styles.scheduleTitle}>Organic Chem Lab</ThemedText>
                            <ThemedText style={styles.scheduleTime}>11:50 AM</ThemedText>
                        </View>
                    </View>
                    <View style={styles.separator} />
                    <View style={styles.scheduleItem}>
                        <IconSymbol name="chevron.left.forwardslash.chevron.right" size={20} color="#fff" style={styles.scheduleIcon} />
                        <View>
                            <ThemedText style={styles.scheduleTitle}>Calculus I</ThemedText>
                            <ThemedText style={styles.scheduleTime}>2:30 PM</ThemedText>
                        </View>
                    </View>
                    <View style={styles.separator} />
                    <View style={styles.scheduleItem}>
                        <IconSymbol name="calendar" size={20} color="#fff" style={styles.scheduleIcon} />
                        <View>
                            <ThemedText style={styles.scheduleTitle}>Study Group</ThemedText>
                            <ThemedText style={styles.scheduleTime}>4:00 PM</ThemedText>
                        </View>
                    </View>

                </View>

                {/* Bottom Navigation Buttons */}
                <View style={styles.bottomNavContainer}>
                    {features.map((feature, index) => (
                        <Link key={index} href={feature.route as any} asChild>
                            <TouchableOpacity style={styles.navButton}>
                                <View style={[styles.navIconContainer, { backgroundColor: feature.color }]}>
                                    <IconSymbol name={feature.icon as any} size={24} color="white" />
                                </View>
                                <ThemedText style={styles.navText}>{feature.name}</ThemedText>
                            </TouchableOpacity>
                        </Link>
                    ))}
                </View>

            </ScrollView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
        paddingTop: 60,
    },
    header: {
        alignItems: 'center',
        marginBottom: 30,
    },
    headerTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#2c3e50',
        letterSpacing: 2,
    },
    headerSubtitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
        marginTop: 5,
        textAlign: 'center',
        textShadowColor: 'rgba(0,0,0,0.2)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
    },
    headerTagline: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 5,
    },
    attendanceCard: {
        borderRadius: 25,
        overflow: 'hidden',
        marginBottom: 20,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    attendanceGradient: {
        padding: 25,
    },
    attendanceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    progressContainer: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    circle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 8,
        borderColor: 'rgba(255,255,255,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
        borderTopColor: '#fff',
        borderRightColor: '#fff',
    },
    percentageText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#fff',
    },
    attendanceLabel: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.9)',
    },
    profileSection: {
        alignItems: 'center',
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        marginBottom: 10,
        borderWidth: 2,
        borderColor: 'white',
        overflow: 'hidden',
    },
    avatarImage: {
        width: '100%',
        height: '100%',
    },
    userName: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 18,
        marginBottom: 2,
    },
    academicBadge: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 10,
        marginBottom: 5,
    },
    academicText: {
        color: 'rgba(255,255,255,0.9)',
        fontSize: 10,
        fontWeight: '600',
    },
    glassCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
        letterSpacing: 1,
    },
    scheduleItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
    },
    scheduleIcon: {
        marginRight: 15,
        opacity: 0.9,
    },
    scheduleTitle: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },
    scheduleTime: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 12,
    },
    separator: {
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.2)',
        marginVertical: 5,
    },
    bottomNavContainer: {
        marginTop: 10,
    },
    navButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        borderRadius: 15,
        padding: 5,
        paddingHorizontal: 15,
        marginBottom: 10,
        flexDirection: 'row',
        alignItems: 'center',
        height: 60,
    },
    navIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    navText: {
        color: '#333',
        fontWeight: '600',
        fontSize: 16,
    },
});
