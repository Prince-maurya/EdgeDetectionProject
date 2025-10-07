// Example native processing file for non-Android build (for reference)
#include <opencv2/opencv.hpp>
#include <iostream>

int main() {
    cv::Mat img = cv::imread("sample.png");
    if (img.empty()) {
        std::cerr << "No image found\n";
        return 1;
    }
    cv::Mat edges;
    cv::Canny(img, edges, 100, 200);
    cv::imwrite("edges.png", edges);
    return 0;
}
