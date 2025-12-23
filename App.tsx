import React from 'react';
import { Alert, StyleSheet, View, Text } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Camera, useCameraDevice, useCameraPermission } from 'react-native-vision-camera';

import { useAppState, useCameraCapture, useEnrollModal } from './src/hooks';
import { detectSingleFace, getFaceSignature, recognizeFace } from './src/services';
import { StatusBar, ModeSwitch, CaptureButton, EnrollModal } from './src/components';

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <MainScreen />
    </SafeAreaProvider>
  );
}

function MainScreen(): React.JSX.Element {
  const insets = useSafeAreaInsets();
  const { hasPermission, requestPermission } = useCameraPermission();
  const device = useCameraDevice('front');

  const { cameraRef, takePhoto } = useCameraCapture();
  const { showModal, enrollName, setEnrollName, openModal, closeModal } = useEnrollModal();
  const { state, pendingEmbedding, setPendingEmbedding, updateStatus, setProcessing, toggleMode, enrollUser } = useAppState();

  React.useEffect(() => {
    if (!hasPermission) requestPermission();
  }, [hasPermission, requestPermission]);

  const handleCapture = async () => {
    if (state.isProcessing) return;
    setProcessing(true);
    updateStatus('Capturing...');

    try {
      const photoPath = await takePhoto();
      if (!photoPath) { setProcessing(false); return; }

      updateStatus('Detecting face...');
      const faceResult = await detectSingleFace(photoPath);

      if (!faceResult.isValid) {
        updateStatus(faceResult.error || 'No valid face');
        setProcessing(false);
        return;
      }

      if (state.mode === 'enrollment') {
        await handleEnrollment(photoPath);
      } else {
        await handleRecognition(photoPath);
      }
    } catch (error) {
      updateStatus('Error occurred');
    } finally {
      setProcessing(false);
    }
  };

  const handleEnrollment = async (photoPath: string) => {
    updateStatus('Generating signature...');
    const result = await getFaceSignature(photoPath);

    if (!result.success || !result.embedding) {
      updateStatus(result.error || 'Failed');
      return;
    }

    if (state.enrolledUsers.length > 0) {
      const match = recognizeFace(result.embedding, state.enrolledUsers, 0.7);
      if (match.recognized && match.user) {
        Alert.alert('Already Enrolled', `Registered as "${match.user.name}"`);
        return;
      }
    }

    setPendingEmbedding(result.embedding);
    openModal();
  };

  const handleRecognition = async (photoPath: string) => {
    if (state.enrolledUsers.length === 0) {
      updateStatus('No users enrolled');
      return;
    }

    updateStatus('Identifying...');
    const result = await getFaceSignature(photoPath);

    if (!result.success || !result.embedding) {
      updateStatus('Failed to process');
      return;
    }

    const match = recognizeFace(result.embedding, state.enrolledUsers, 0.7);
    if (match.recognized && match.user) {
      Alert.alert('Recognized!', `Hello, ${match.user.name}!`);
    } else {
      Alert.alert('Not Recognized', 'Face not enrolled');
    }
  };

  const completeEnrollment = async () => {
    if (await enrollUser(enrollName)) {
      Alert.alert('Success', `${enrollName} enrolled!`);
      closeModal();
    }
  };

  if (!hasPermission || !device) {
    return <View style={styles.center}><Text style={styles.text}>Camera required</Text></View>;
  }

  return (
    <View style={styles.container}>
      <Camera ref={cameraRef} style={StyleSheet.absoluteFill} device={device} isActive={true} photo={true} />
      <View style={[styles.top, { paddingTop: insets.top + 20 }]}>
        <ModeSwitch mode={state.mode} onToggle={toggleMode} />
      </View>
      <View style={[styles.bottom, { paddingBottom: insets.bottom + 20 }]}>
        <StatusBar message={state.statusMessage} enrolledCount={state.enrolledUsers.length} />
        <CaptureButton isProcessing={state.isProcessing} onPress={handleCapture} />
      </View>
      <EnrollModal visible={showModal} name={enrollName} onNameChange={setEnrollName} onConfirm={completeEnrollment} onCancel={closeModal} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' },
  text: { color: '#FFF', fontSize: 18 },
  top: { position: 'absolute', top: 0, left: 0, right: 0, alignItems: 'center' },
  bottom: { position: 'absolute', bottom: 0, left: 0, right: 0, alignItems: 'center' },
});

export default App;
