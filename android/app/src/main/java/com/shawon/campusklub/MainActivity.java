package com.shawon.campusklub;

import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.graphics.Color;
import android.graphics.Insets;
import android.os.Build;
import android.os.Bundle;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.window.OnBackInvokedCallback;
import android.window.OnBackInvokedDispatcher;
import android.webkit.WebViewClient;
import android.widget.Toast;

import java.io.File;
import java.io.FileOutputStream;

/** Campus Klub Android shell: offline WebView wrapper around the web app.
 *  localStorage persists via DOM storage; external links open in browser. */
public class MainActivity extends Activity {
    private WebView web;
    // System-bar insets in dp (= CSS px), pushed to the page as CSS variables.
    private float safeTop, safeBottom, safeLeft, safeRight;

    public class Bridge {
        @JavascriptInterface
        public void copyText(String text) {
            ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
            if (cm != null) cm.setPrimaryClip(ClipData.newPlainText("Campus Klub", text));
        }
        /** Light background -> dark status/nav icons, and vice versa. */
        @JavascriptInterface
        public void setStatusBarAppearance(boolean lightBackground) {
            runOnUiThread(() -> applyBarAppearance(lightBackground));
        }
        @JavascriptInterface
        public void saveBase64(String name, String b64) {
            try {
                File dir = getExternalFilesDir(null);
                File out = new File(dir, name);
                try (FileOutputStream fos = new FileOutputStream(out)) {
                    fos.write(Base64.decode(b64, Base64.DEFAULT));
                }
                runOnUiThread(() -> Toast.makeText(MainActivity.this,
                        "Saved to " + out.getAbsolutePath(), Toast.LENGTH_LONG).show());
            } catch (Exception e) {
                runOnUiThread(() -> Toast.makeText(MainActivity.this,
                        "Download failed", Toast.LENGTH_SHORT).show());
            }
        }
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Edge-to-edge (enforced at targetSdk 35): bars transparent, the page
        // pads itself with the real insets instead of hiding under them.
        Window window = getWindow();
        window.setStatusBarColor(Color.TRANSPARENT);
        window.setNavigationBarColor(Color.TRANSPARENT);
        if (Build.VERSION.SDK_INT >= 30) {
            window.setDecorFitsSystemWindows(false);
        } else {
            window.getDecorView().setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
        web = new WebView(this);
        setContentView(web);
        web.setOnApplyWindowInsetsListener((v, insets) -> {
            float density = getResources().getDisplayMetrics().density;
            if (Build.VERSION.SDK_INT >= 30) {
                Insets bars = insets.getInsets(
                        WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                safeTop = bars.top / density;
                safeBottom = bars.bottom / density;
                safeLeft = bars.left / density;
                safeRight = bars.right / density;
            } else {
                safeTop = insets.getSystemWindowInsetTop() / density;
                safeBottom = insets.getSystemWindowInsetBottom() / density;
                safeLeft = insets.getSystemWindowInsetLeft() / density;
                safeRight = insets.getSystemWindowInsetRight() / density;
            }
            applyInsetsToPage();
            return insets;
        });
        web.requestApplyInsets();
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);          // localStorage persistence
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(true);
        web.addJavascriptInterface(new Bridge(), "CampusKlub");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView view, String url) {
                // Insets may have arrived before the page existed.
                applyInsetsToPage();
                web.requestApplyInsets();
            }
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                String url = req.getUrl().toString();
                if (url.startsWith("file:///android_asset/")) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); }
                catch (Exception ignored) { }
                return true;
            }
        });
        web.setDownloadListener((url, ua, disposition, mime, len) -> {
            if (url.startsWith("blob:")) {
                String js = "fetch('" + url + "').then(r=>r.blob()).then(b=>{"
                        + "const fr=new FileReader();fr.onload=()=>{"
                        + "CampusKlub.saveBase64('press-release.txt',"
                        + "fr.result.split(',')[1]);};fr.readAsDataURL(b);});";
                web.evaluateJavascript(js, null);
            } else {
                try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); }
                catch (Exception ignored) { }
            }
        });
        // Predictive back (API 33+): same JS history stack decides.
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::handleBackPressed);
        }
        if (savedInstanceState != null) web.restoreState(savedInstanceState);
        else web.loadUrl("file:///android_asset/www/index.html");
    }

    private void applyInsetsToPage() {
        if (web == null) return;
        String js = "(function(){var r=document.documentElement.style;"
                + "r.setProperty('--safe-top','" + safeTop + "px');"
                + "r.setProperty('--safe-bottom','" + safeBottom + "px');"
                + "r.setProperty('--safe-left','" + safeLeft + "px');"
                + "r.setProperty('--safe-right','" + safeRight + "px');})()";
        web.evaluateJavascript(js, null);
    }

    private void applyBarAppearance(boolean lightBackground) {
        Window window = getWindow();
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = window.getInsetsController();
            if (c != null) {
                int mask = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                        | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
                c.setSystemBarsAppearance(lightBackground ? mask : 0, mask);
            }
        } else {
            int flags = window.getDecorView().getSystemUiVisibility();
            int light = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR
                    | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            window.getDecorView().setSystemUiVisibility(
                    lightBackground ? (flags | light) : (flags & ~light));
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    public void onBackPressed() {
        handleBackPressed();
    }

    /** Back goes to the page's view stack: sheets close first, then the
     *  previous tab. Only at Home does back leave the app (minimise). */
    private void handleBackPressed() {
        if (web == null) { moveTaskToBack(true); return; }
        web.evaluateJavascript(
                "(function(){return !!(window.__campusKlubBack && window.__campusKlubBack());})()",
                value -> { if (!"true".equals(value)) moveTaskToBack(true); });
    }
}
