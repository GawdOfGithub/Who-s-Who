import React from 'react';
import {
    Modal,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';

interface EnrollModalProps {
    visible: boolean;
    name: string;
    onNameChange: (name: string) => void;
    onConfirm: () => void;
    onCancel: () => void;
}

export function EnrollModal({
    visible,
    name,
    onNameChange,
    onConfirm,
    onCancel,
}: EnrollModalProps): React.JSX.Element {
    return (
        <Modal visible={visible} transparent animationType="fade">
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.overlay}
            >
                <View style={styles.container}>
                    <Text style={styles.title}>Enter Name</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Enter person's name"
                        placeholderTextColor="#888888"
                        value={name}
                        onChangeText={onNameChange}
                        autoFocus
                    />
                    <View style={styles.buttonRow}>
                        <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
                            <Text style={styles.cancelText}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.confirmButton} onPress={onConfirm}>
                            <Text style={styles.confirmText}>Enroll</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    container: {
        backgroundColor: '#1C1C1E',
        borderRadius: 16,
        padding: 24,
        width: '85%',
        maxWidth: 340,
    },
    title: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 20,
    },
    input: {
        backgroundColor: '#2C2C2E',
        borderRadius: 10,
        padding: 16,
        fontSize: 16,
        color: '#FFFFFF',
        marginBottom: 20,
    },
    buttonRow: {
        flexDirection: 'row',
        gap: 12,
    },
    cancelButton: {
        flex: 1,
        padding: 16,
        borderRadius: 10,
        backgroundColor: '#2C2C2E',
        alignItems: 'center',
    },
    cancelText: {
        color: '#FF3B30',
        fontSize: 16,
        fontWeight: '600',
    },
    confirmButton: {
        flex: 1,
        padding: 16,
        borderRadius: 10,
        backgroundColor: '#007AFF',
        alignItems: 'center',
    },
    confirmText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
});
