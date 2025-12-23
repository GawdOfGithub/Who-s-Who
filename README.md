# Who's Who - Face Recognition App

A React Native mobile application that performs on-device face recognition for user enrollment and identification.

---

## 📱 Demo

> **Add your demo GIF/Video here showing:**
> - Enrollment Mode: Capturing and saving a new user's face
> - Recognition Mode: Identifying an enrolled user

![Enrollment Demo](./demo/enrollment.gif)
![Recognition Demo](./demo/recognition.gif)

---

## ✅ Assignment Criteria Met

| Requirement | Status | Implementation |
|-------------|--------|----------------|
| Face Detection - exactly 1 face | ✅ | `detectSingleFace()` validates face count |
| Unique Facial Signature | ✅ | 128-dimension embeddings via landmarks/TFLite |
| Compare against database | ✅ | Euclidean distance comparison |
| Data Persistence | ✅ | AsyncStorage persists enrolled users |
| Enrollment Mode | ✅ | Capture + name input UI |
| Recognition Mode | ✅ | Real-time identification with confidence |

---

## 🛠 Technical Stack

| Component | Technology |
|-----------|------------|
| **Framework** | React Native CLI (v0.83) |
| **Camera** | react-native-vision-camera (v4.x) |
| **Face Detection** | @react-native-ml-kit/face-detection |
| **Embeddings** | react-native-fast-tflite + Landmark-based fallback |
| **File System** | react-native-fs |
| **Persistence** | @react-native-async-storage/async-storage |

---

## 🧠 Recognition Logic

### Face Detection
Uses Google ML Kit for fast, accurate on-device face detection with landmark tracking.

```typescript
// Validates exactly 1 face is present
const result = await detectSingleFace(imagePath);
if (!result.isValid) {
  // Handle: no face, multiple faces, or quality issues
}
```

### Embedding Generation
Generates unique facial signatures using:
1. **TFLite Model** (when available): 128-dim MobileFaceNet embeddings
2. **Landmark Fallback**: Geometric ratios from facial landmarks

```typescript
// Preprocessing: 112x112 resize + [-1, 1] normalization
floatData[i] = (pixel / 127.5) - 1.0;
```

### Euclidean Distance Comparison
Compares facial embeddings using L2 distance with calibrated threshold:

```typescript
// Lower distance = more similar
const distance = calculateEuclideanDistance(newEmbedding, storedEmbedding);
const isMatch = distance < 0.7; // Calibrated threshold
```

### Data Flow
```
Capture Photo → Detect Single Face → Generate Embedding → Compare/Store
```

---

## 📂 Project Structure

```
WhosWhoApp2/
├── App.tsx                     # Main UI with Enrollment/Recognition modes
├── src/
│   └── services/
│       └── FaceService.ts      # Face detection, embeddings, persistence
├── android/
│   └── app/src/main/
│       └── AndroidManifest.xml # Camera permissions
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Android Studio with SDK 24+
- React Native development environment

### Installation
```bash
# Install dependencies
npm install

# Start Metro bundler
npx react-native start

# Build and run on Android
npx react-native run-android
```

### Build Release APK
```bash
cd android && ./gradlew assembleRelease --no-daemon
# Output: android/app/build/outputs/apk/release/app-release.apk
```

---

## 🔧 Key Features

- **On-Device Processing**: All face detection and recognition happens locally
- **Persistent Storage**: Enrolled users survive app restarts
- **Quality Validation**: Checks face size, rotation angles
- **Calibrated Threshold**: 0.7 Euclidean distance for accurate matching
- **Front Camera**: Optimized for selfie-style enrollment

---

## 📋 Permissions

```xml
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.INTERNET" />
<uses-feature android:name="android.hardware.camera.front" android:required="true" />
```

---

## 📄 License

MIT License - See [LICENSE](./LICENSE) for details.
