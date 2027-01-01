package ai.digital.protectionpluginkotlingradlesample

import ai.digital.protectionpluginkotlingradlesample.databinding.SplashFragmentBinding
import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.View.TEXT_ALIGNMENT_CENTER
import android.view.ViewGroup
import androidx.fragment.app.Fragment
import java.io.IOException
import java.io.InputStreamReader

class SplashFragment : Fragment() {
  private var binding: SplashFragmentBinding? = null
  override fun onCreateView(
      inflater: LayoutInflater,
      container: ViewGroup?,
      savedInstanceState: Bundle?
  ): View {
    binding = SplashFragmentBinding.inflate(inflater, container, false)
    return binding!!.root
  }

  override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
    super.onViewCreated(view, savedInstanceState)
    setSecretMessage(view)
  }

  override fun onDestroyView() {
    super.onDestroyView()
    binding = null
  }

  private fun setSecretMessage(view: View) {
    try {
      InputStreamReader(view.context.assets.open("message.txt")).use { reader ->
        val BUFFER_SIZE = 512
        val bytes = CharArray(BUFFER_SIZE)
        reader.read(bytes, 0, BUFFER_SIZE)
        binding!!.textView.also {
          it.text = String(bytes)
          it.isSingleLine = false
          it.textAlignment = TEXT_ALIGNMENT_CENTER
        }
      }
    } catch (e: IOException) {}
  }
}
