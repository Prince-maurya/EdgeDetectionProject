EdgeDetectionProject
====================

This is a scaffold project for the "Real-Time Edge Detection Viewer" assignment.
It contains:
  - android/   : Android Studio compatible project skeleton (stubs) with JNI/native C++ placeholder
  - jni/       : Native C++ processing example (uses OpenCV) and CMakeLists
  - gl/        : OpenGL ES renderer stubs
  - web/       : A working TypeScript/JavaScript web viewer (ready to open with Live Server)

IMPORTANT:
  - The Android native code references OpenCV. To build the Android app, you must install:
      * Android Studio
      * Android NDK
      * OpenCV Android SDK (or use OpenCV via CMake or package)
  - The provided Android code is a scaffold and should be opened in Android Studio. Follow the README Android section for steps.

Web viewer:
  - The web viewer in /web is fully functional without additional setup.
  - Open web/index.html with Live Server (VS Code) or any static server.

Folder structure:
- android/
  - build.gradle (project)
  - app/
    - build.gradle (module)
    - src/main/AndroidManifest.xml
    - src/main/java/com/example/edgedetection/MainActivity.kt
    - src/main/java/com/example/edgedetection/JNIInterface.kt
    - src/main/cpp/native-lib.cpp
    - src/main/cpp/CMakeLists.txt
- jni/
  - native-lib.cpp       (example processing)
  - CMakeLists.txt
- gl/
  - Renderer.h
  - Renderer.cpp
- web/
  - index.html
  - src/main.js
  - style.css
- README.md

=== Quick Web Run ===
1. Open `web` folder in VS Code.
2. Install Live Server extension.
3. Open web/index.html -> Right click -> Open with Live Server.
4. Click "Use Sample Image" to load a test frame.

=== Quick Android Open in Android Studio ===
1. Open Android Studio.
2. Choose "Open an existing Android Studio project" -> select the `android` folder in this project.
3. Install any missing SDK/NDK components as prompted.
4. Add OpenCV Android SDK to the project (or configure CMake to find OpenCV).
5. Build & Run on a device. The app is a scaffold and demonstrates JNI calls and provides placeholders for camera/OpenGL integration.

If you want, I can:
  - Add a simple Node.js WebSocket test server to stream sample frames to the web viewer.
  - Improve Android camera code to a working Camera2 + TextureView demo (requires more setup).
