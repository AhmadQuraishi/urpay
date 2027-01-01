package com.github.razir.progressbutton

import android.content.Context
import java.io.ByteArrayOutputStream

class ResourceUtil {
    fun getRhyme(context: Context): String {
        return try {
            val inputStream = context.assets.open("rhyme.txt")
            val byteArrayOutputStream = ByteArrayOutputStream()
            var i = inputStream.read()
            while (i != -1) {
                byteArrayOutputStream.write(i)
                i = inputStream.read()
            }

            inputStream.close()

            byteArrayOutputStream.toString()
        } catch (e: Exception) {
            "Failed to read rhyme.txt asset"
        }
    }

    fun getHelloFromAlerterAAR(): String = getHelloFromAARImpl()

    private external fun getHelloFromAARImpl(): String

    companion object {
        // Used to load the 'native-lib' library on application startup.
        init {
            System.loadLibrary("native-lib-aar")
        }
    }
}