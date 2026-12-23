package io.github.taslimzafar.pocketcityrush;
import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebView;
public class Game extends Activity {
  WebView view;
  public void onCreate(Bundle state){
    super.onCreate(state);
    view=new WebView(this);
    view.getSettings().setJavaScriptEnabled(true);
    view.getSettings().setDomStorageEnabled(true);
    view.getSettings().setAllowFileAccess(false);
    view.getSettings().setAllowContentAccess(false);
    setContentView(view);
    view.loadUrl("file:///android_asset/index.html");
  }
  protected void onPause(){view.onPause();super.onPause();}
  protected void onResume(){super.onResume();view.onResume();}
}
