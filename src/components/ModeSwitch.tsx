import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { AppMode } from '../types';

interface ModeSwitchProps {
    mode: AppMode;
    onToggle: () => void;
}

export function ModeSwitch({ mode, onToggle }: ModeSwitchProps): React.JSX.Element {
    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={[styles.modeButton, mode === 'enrollment' && styles.activeMode]}
                onPress={mode === 'recognition' ? onToggle : undefined}
            >
                <Text style={[styles.modeText, mode === 'enrollment' && styles.activeText]}>
                    Enroll
                </Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={[styles.modeButton, mode === 'recognition' && styles.activeMode]}
                onPress={mode === 'enrollment' ? onToggle : undefined}
            >
                <Text style={[styles.modeText, mode === 'recognition' && styles.activeText]}>
                    Recognize
                </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        borderRadius: 25,
        padding: 4,
        marginBottom: 20,
    },
    modeButton: {
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 21,
    },
    activeMode: {
        backgroundColor: '#007AFF',
    },
    modeText: {
        color: '#888888',
        fontSize: 16,
        fontWeight: '600',
    },
    activeText: {
        color: '#FFFFFF',
    },
});
