import { ThemedText } from '@/components/themed-text';
import { StyleSheet, View } from 'react-native';

export default function PlaceholderScreen() {
    return (
        <View style={styles.container}>
            <ThemedText type="title">Under Construction</ThemedText>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    }
})
