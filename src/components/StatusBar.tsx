import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface StatusBarProps {
    message: string;
    enrolledCount: number;
}

export function StatusBar({ message, enrolledCount }: StatusBarProps): React.JSX.Element {
    return (
        <View style={styles.container}>
            <Text style={styles.statusText}>{message}</Text>
            <Text style={styles.countText}>Enrolled: {enrolledCount}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        padding: 16,
        borderRadius: 12,
        marginHorizontal: 20,
        marginBottom: 20,
    },
    statusText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '600',
        textAlign: 'center',
    },
    countText: {
        color: '#AAAAAA',
        fontSize: 14,
        textAlign: 'center',
        marginTop: 4,
    },
});
