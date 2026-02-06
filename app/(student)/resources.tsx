import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';

const RESOURCES = [
    {
        subject: 'Computer Networks',
        items: [
            { id: '1', name: 'Unit 1 Lecture Notes', type: 'PDF' },
            { id: '2', name: 'Lab Manual - Socket Prog', type: 'DOC' },
        ]
    },
    {
        subject: 'Operating Systems',
        items: [
            { id: '3', name: 'Process Scheduling Slides', type: 'PPT' },
            { id: '4', name: 'Deadlock Prevention', type: 'PDF' },
            { id: '5', name: '2022 Question Paper', type: 'PDF' },
        ]
    },
    {
        subject: 'Software Engineering',
        items: [
            { id: '6', name: 'Agile Methodology', type: 'PDF' },
        ]
    }
];

export default function ResourcesScreen() {
    const [expandedSubject, setExpandedSubject] = useState<string | null>(null);

    const toggleSubject = (subject: string) => {
        setExpandedSubject(expandedSubject === subject ? null : subject);
    };

    return (
        <LinearGradient
            colors={['#141E30', '#243B55']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.container}
        >
            <View style={styles.header}>
                <ThemedText type="title" style={styles.headerTitle}>Resources</ThemedText>
                <ThemedText style={styles.headerSubtitle}>Profs Uploads & Notes</ThemedText>
            </View>

            <ScrollView contentContainerStyle={styles.listContainer}>
                {RESOURCES.map((group) => (
                    <View key={group.subject} style={styles.groupContainer}>
                        <TouchableOpacity
                            style={styles.groupHeader}
                            onPress={() => toggleSubject(group.subject)}
                        >
                            <ThemedText type="subtitle" style={styles.groupTitle}>{group.subject}</ThemedText>
                            <IconSymbol
                                name="chevron.right"
                                size={20}
                                color="#D1D5DB"
                                style={{ transform: [{ rotate: expandedSubject === group.subject ? '90deg' : '0deg' }] }}
                            />
                        </TouchableOpacity>

                        {expandedSubject === group.subject && (
                            <View style={styles.itemsList}>
                                {group.items.map((item) => (
                                    <TouchableOpacity key={item.id} style={styles.itemRow}>
                                        <View style={styles.itemIcon}>
                                            <IconSymbol name="doc.text.fill" size={20} color="#1F2937" />
                                        </View>
                                        <View style={styles.itemInfo}>
                                            <ThemedText style={styles.itemName}>{item.name}</ThemedText>
                                            <ThemedText style={styles.itemType}>{item.type}</ThemedText>
                                        </View>
                                        <IconSymbol name="paperplane.fill" size={20} color="#22d3ee" />
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}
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
    headerSubtitle: {
        color: '#9CA3AF',
        marginTop: 5,
    },
    listContainer: {
        padding: 20,
    },
    groupContainer: {
        marginBottom: 15,
        backgroundColor: '#1E293B',
        borderRadius: 12,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#334155',
    },
    groupHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#1e293b',
    },
    groupTitle: {
        color: '#fff',
        fontSize: 18,
    },
    itemsList: {
        padding: 10,
        backgroundColor: '#0f172a',
    },
    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        backgroundColor: '#1e293b',
        borderRadius: 10,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#334155',
    },
    itemIcon: {
        width: 40,
        height: 40,
        backgroundColor: '#cbd5e1',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    itemInfo: {
        flex: 1,
    },
    itemName: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },
    itemType: {
        color: '#94a3b8',
        fontSize: 12,
        fontWeight: 'bold',
    }
});
