#include <jni.h>
#include <string>

// Example native method. In a real project, add OpenCV includes and
// processing logic. This function just returns a test string.
extern "C"
JNIEXPORT jstring JNICALL
Java_com_example_edgedetection_MainActivity_stringFromJNI(JNIEnv* env, jobject /* this */) {
    std::string hello = "EdgeDetection native loaded (stub)";
    return env->NewStringUTF(hello.c_str());
}

// Example stub of processing function (commented: requires OpenCV)
/*
#include <opencv2/opencv.hpp>
extern "C"
JNIEXPORT void JNICALL
Java_com_example_edgedetection_JNIInterface_processFrame(JNIEnv* env, jobject obj, jlong matAddr) {
    cv::Mat &mat = *(cv::Mat*)matAddr;
    cv::Mat edges;
    cv::Canny(mat, edges, 100, 200);
    cv::cvtColor(edges, mat, cv::COLOR_GRAY2RGBA);
}
*/
