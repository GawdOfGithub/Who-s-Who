import React from 'react';
import { StyleSheet, Text, TouchableOpacity, ActivityIndicator } from 'react-native';

interface CaptureButtonProps {
    isProcessing: boolean;
    onPress: () => void;
}

export function CaptureButton({ isProcessing, onPress }: CaptureButtonProps): React.JSX.Element {
    return (
        <TouchableOpacity
            style={[styles.button, isProcessing && styles.disabled]}
            onPress={onPress}
            disabled={isProcessing}
        >
            {isProcessing ? (
                <ActivityIndicator color="#FFFFFF" size="large" />
            ) : (
                <Text style={styles.text}>Capture</Text>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#FF3B30',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 4,
        borderColor: '#FFFFFF',
        marginBottom: 30,
    },
    disabled: {
        backgroundColor: '#666666',
    },
    text: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '700',
    },
});
