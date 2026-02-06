import { ThemedText } from '@/components/themed-text';
import { StyleSheet, View } from 'react-native';

export default function MonitorAttendanceScreen() {
    return (
        <View style={styles.container}>
            <ThemedText type="title">Monitor Attendance</ThemedText>
            <ThemedText>List of students and their attendance records will be displayed here.</ThemedText>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20
    }
})
