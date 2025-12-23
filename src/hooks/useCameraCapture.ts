import { useRef, useCallback } from 'react';
import { Camera, PhotoFile } from 'react-native-vision-camera';

export function useCameraCapture() {
    const cameraRef = useRef<Camera>(null);

    const takePhoto = useCallback(async (): Promise<string | null> => {
        if (!cameraRef.current) return null;

        const photo: PhotoFile = await cameraRef.current.takePhoto({
            flash: 'off',
            enableShutterSound: false,
        });

        return `file://${photo.path}`;
    }, []);

    return { cameraRef, takePhoto };
}
