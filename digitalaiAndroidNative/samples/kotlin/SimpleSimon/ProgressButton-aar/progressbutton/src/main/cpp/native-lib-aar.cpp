#include <jni.h>
#include <string>

extern "C"
JNIEXPORT jstring

JNICALL
Java_com_github_razir_progressbutton_ResourceUtil_getHelloFromAARImpl(JNIEnv *env, jobject /* this */) {
    std::string hello = "Hello from AAR native lib!";

    return env->NewStringUTF(hello.c_str());
}