#pragma once
class Renderer {
public:
    Renderer();
    ~Renderer();
    void init();
    void renderFrame(unsigned char* pixels, int width, int height);
};
