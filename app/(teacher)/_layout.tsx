import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import TabBarBackground from '@/components/ui/tab-bar-background';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TeacherLayout() {
    const colorScheme = useColorScheme();

    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: colorScheme === 'dark' ? '#fff' : '#E67E22', // Orange for teachers
                headerShown: false,
                tabBarButton: HapticTab,
                tabBarBackground: TabBarBackground,
                tabBarStyle: Platform.select({
                    ios: {
                        position: 'absolute',
                    },
                    default: {},
                }),
            }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Dashboard',
                    tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
                }}
            />
            <Tabs.Screen
                name="monitor-attendance"
                options={{
                    title: 'Monitor',
                    tabBarIcon: ({ color }) => <IconSymbol size={28} name="list.bullet.clipboard.fill" color={color} />,
                }}
            />
            <Tabs.Screen
                name="take-attendance"
                options={{
                    title: 'Take Attendance',
                    tabBarIcon: ({ color }) => <IconSymbol size={28} name="camera.fill" color={color} />,
                }}
            />
        </Tabs>
    );
}
