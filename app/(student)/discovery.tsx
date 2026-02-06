import { ThemedText } from '@/components/themed-text';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useRef, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { WebView } from 'react-native-webview';

const LOCATIONS = [
    {
        id: '1',
        name: 'Library',
        image: 'https://pannellum.org/images/alma.jpg',
        description: 'Central Library with visual archive.'
    },
    {
        id: '2',
        name: 'Auditorium',
        image: 'https://pannellum.org/images/cerro-toco-0.jpg', // Placeholder for auditorium-like feel
        description: 'Main Auditorium for events.'
    },
    {
        id: '3',
        name: 'Science Lab',
        image: 'https://pannellum.org/images/bma-0.jpg', // Placeholder for lab feel
        description: 'Advanced Chemistry Laboratory.'
    }
];

export default function DiscoveryScreen() {
    const [selectedLocation, setSelectedLocation] = useState(LOCATIONS[0]);
    const webViewRef = useRef<WebView>(null);

    const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Pannellum</title>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css"/>
        <script type="text/javascript" src="https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js"></script>
        <style>
            body, html { width: 100%; height: 100%; margin: 0; padding: 0; overflow: hidden; background-color: #000; }
            #panorama { width: 100%; height: 100%; }
        </style>
    </head>
    <body>
        <div id="panorama"></div>
        <script>
            pannellum.viewer('panorama', {
                "type": "equirectangular",
                "panorama": "${selectedLocation.image}",
                "autoLoad": true,
                "compass": true,
                "showControls": false // Cleaner look for mobile
            });
        </script>
    </body>
    </html>
  `;

    return (
        <LinearGradient
            colors={['#141E30', '#243B55']}
            style={styles.container}
        >
            <View style={styles.header}>
                <ThemedText type="title" style={styles.headerTitle}>Discovery</ThemedText>
                <ThemedText style={styles.headerSubtitle}>Virtual Campus Tour</ThemedText>
            </View>

            <View style={styles.viewerContainer}>
                <WebView
                    ref={webViewRef}
                    originWhitelist={['*']}
                    source={{ html: htmlContent }}
                    style={styles.webview}
                    startInLoadingState={true}
                    renderLoading={() => <ActivityIndicator size="large" color="#22d3ee" style={styles.loading} />}
                />
            </View>

            <View style={styles.infoContainer}>
                <ThemedText type="subtitle" style={styles.locationTitle}>{selectedLocation.name}</ThemedText>
                <ThemedText style={styles.locationDesc}>{selectedLocation.description}</ThemedText>
            </View>

            <View style={styles.selectorContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.selectorContent}>
                    {LOCATIONS.map((loc) => (
                        <TouchableOpacity
                            key={loc.id}
                            style={[styles.locationButton, selectedLocation.id === loc.id && styles.locationButtonActive]}
                            onPress={() => setSelectedLocation(loc)}
                        >
                            <ThemedText style={[styles.locationText, selectedLocation.id === loc.id && styles.locationTextActive]}>{loc.name}</ThemedText>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>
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
        backgroundColor: '#141E30',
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
    viewerContainer: {
        flex: 1,
        backgroundColor: '#000',
    },
    webview: {
        flex: 1,
        backgroundColor: 'transparent',
    },
    loading: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        zIndex: 1,
    },
    infoContainer: {
        padding: 15,
        paddingHorizontal: 20,
        backgroundColor: '#1F2937',
    },
    locationTitle: {
        color: '#fff',
        fontSize: 20,
        marginBottom: 5,
    },
    locationDesc: {
        color: '#D1D5DB',
        fontSize: 14,
    },
    selectorContainer: {
        paddingBottom: 30, // Bottom padding
        paddingTop: 15,
        backgroundColor: '#141E30',
    },
    selectorContent: {
        paddingHorizontal: 20,
        gap: 15,
    },
    locationButton: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 20,
        backgroundColor: '#1F2937',
        borderWidth: 1,
        borderColor: '#374151',
    },
    locationButtonActive: {
        backgroundColor: '#22d3ee',
        borderColor: '#22d3ee',
    },
    locationText: {
        color: '#9CA3AF',
        fontWeight: '600',
    },
    locationTextActive: {
        color: '#0f172a',
    },
});
