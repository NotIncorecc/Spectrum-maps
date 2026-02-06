import { ThemedText } from '@/components/themed-text';
import { StyleSheet, View } from 'react-native';

export default function TakeAttendanceScreen() {
    return (
        <View style={styles.container}>
            <ThemedText type="title">Take Attendance</ThemedText>
            <ThemedText>Camera interface for face recognition will be implemented here.</ThemedText>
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
