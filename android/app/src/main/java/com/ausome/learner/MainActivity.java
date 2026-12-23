package com.ausome.learner;

import android.Manifest;
import android.annotation.SuppressLint;
import android.content.pm.PackageManager;
import android.media.MediaRecorder;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.tts.TextToSpeech;
import android.speech.tts.Voice;
import android.util.Base64;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import java.io.File;
import java.io.FileInputStream;
import java.util.Locale;
import java.util.Set;
import org.json.JSONObject;

public class MainActivity extends AppCompatActivity {
    private static final int REQ_RECORD_AUDIO = 401;
    private WebView webView;
    private TextToSpeech tts;
    private boolean ttsReady = false;
    private long lastBackPressMs = 0;
    private MediaRecorder mediaRecorder;
    private File pendingAudioFile;
    private boolean isRecordingAudio = false;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private Runnable autoStopRunnable;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // Immersive sticky full-screen mode for children's app
        hideSystemUI();

        // Initialize built-in offline Android Text-to-Speech with the most natural voice available
        tts = new TextToSpeech(this, status -> {
            if (status == TextToSpeech.SUCCESS) {
                int res = tts.setLanguage(Locale.US);
                if (res != TextToSpeech.LANG_MISSING_DATA && res != TextToSpeech.LANG_NOT_SUPPORTED) {
                    selectBestNaturalVoice();
                    tts.setSpeechRate(0.88f); // Calm, gentle teacher pace for young learners
                    tts.setPitch(1.04f);      // Warm, friendly tone
                    ttsReady = true;
                }
            }
        });

        webView = new WebView(this);
        setContentView(webView);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setLoadWithOverviewMode(true);
        settings.setUseWideViewPort(true);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setMediaPlaybackRequiresUserGesture(false); // Allow offline MP3 voice-over autoplay

        // Bridge Android TTS & Native AAC Recorder to JavaScript
        webView.addJavascriptInterface(new TTSBridge(), "AndroidTTS");
        webView.addJavascriptInterface(new AudioRecorderBridge(), "AndroidRecorder");

        // Hardware acceleration
        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);

        webView.setWebViewClient(new WebViewClient());
        webView.loadUrl("file:///android_asset/index.html");
    }

    private void selectBestNaturalVoice() {
        try {
            Set<Voice> voices = tts.getVoices();
            if (voices == null || voices.isEmpty()) return;
            Voice best = null;
            int bestScore = -1;
            for (Voice v : voices) {
                if (v == null || v.getLocale() == null) continue;
                if (!"en".equalsIgnoreCase(v.getLocale().getLanguage())) continue;
                if (v.isNetworkConnectionRequired()) continue; // Keep 100% offline & instant
                int score = v.getQuality();
                if ("US".equalsIgnoreCase(v.getLocale().getCountry())) score += 100;
                String name = v.getName() != null ? v.getName().toLowerCase() : "";
                if (name.contains("neural") || name.contains("natural") || name.contains("sfg") || name.contains("tpf")) {
                    score += 50;
                }
                if (score > bestScore) {
                    bestScore = score;
                    best = v;
                }
            }
            if (best != null) {
                tts.setVoice(best);
            }
        } catch (Exception ignored) {
            // Fall back to default Locale.US voice
        }
    }

    public class TTSBridge {
        @JavascriptInterface
        public void speak(String text) {
            if (ttsReady && tts != null && text != null && !text.trim().isEmpty()) {
                tts.speak(text.trim(), TextToSpeech.QUEUE_FLUSH, null, "kid_tts");
            }
        }

        @JavascriptInterface
        public void speakSegments(String joinedSegments, int pauseMs) {
            if (!ttsReady || tts == null || joinedSegments == null) return;
            String[] parts = joinedSegments.split("\\|\\|");
            int safePause = Math.max(250, Math.min(1200, pauseMs));
            boolean first = true;
            for (int i = 0; i < parts.length; i++) {
                String seg = parts[i].trim();
                if (seg.isEmpty()) continue;
                int mode = first ? TextToSpeech.QUEUE_FLUSH : TextToSpeech.QUEUE_ADD;
                tts.speak(seg, mode, null, "kid_seg_" + i);
                first = false;
                if (i < parts.length - 1) {
                    // Slightly longer pause after the very first heading/title
                    long gap = (i == 0 && parts.length > 2) ? Math.min(1000, safePause + 180) : safePause;
                    tts.playSilentUtterance(gap, TextToSpeech.QUEUE_ADD, "kid_pause_" + i);
                }
            }
        }

        @JavascriptInterface
        public void stop() {
            if (tts != null) {
                tts.stop();
            }
        }
    }

    public class AudioRecorderBridge {
        @JavascriptInterface
        public void startRecording() {
            runOnUiThread(() -> {
                if (ContextCompat.checkSelfPermission(MainActivity.this, Manifest.permission.RECORD_AUDIO)
                        != PackageManager.PERMISSION_GRANTED) {
                    ActivityCompat.requestPermissions(
                            MainActivity.this,
                            new String[]{Manifest.permission.RECORD_AUDIO},
                            REQ_RECORD_AUDIO
                    );
                    notifyAudioRecorded("", "Please allow Microphone permission, then tap Record Voice again.");
                    return;
                }
                if (isRecordingAudio) return;
                try {
                    pendingAudioFile = new File(getCacheDir(), "aac_custom_rec.m4a");
                    if (pendingAudioFile.exists()) pendingAudioFile.delete();
                    mediaRecorder = new MediaRecorder();
                    mediaRecorder.setAudioSource(MediaRecorder.AudioSource.MIC);
                    mediaRecorder.setOutputFormat(MediaRecorder.OutputFormat.MPEG_4);
                    mediaRecorder.setAudioEncoder(MediaRecorder.AudioEncoder.AAC);
                    mediaRecorder.setAudioSamplingRate(44100);
                    mediaRecorder.setAudioEncodingBitRate(64000);
                    mediaRecorder.setOutputFile(pendingAudioFile.getAbsolutePath());
                    mediaRecorder.prepare();
                    mediaRecorder.start();
                    isRecordingAudio = true;
                    autoStopRunnable = () -> stopRecordingInternal();
                    mainHandler.postDelayed(autoStopRunnable, 3500);
                } catch (Exception e) {
                    releaseMediaRecorder();
                    notifyAudioRecorded("", "Could not start microphone recording.");
                }
            });
        }

        @JavascriptInterface
        public void stopRecording() {
            runOnUiThread(MainActivity.this::stopRecordingInternal);
        }
    }

    private void stopRecordingInternal() {
        if (!isRecordingAudio) return;
        isRecordingAudio = false;
        if (autoStopRunnable != null) {
            mainHandler.removeCallbacks(autoStopRunnable);
            autoStopRunnable = null;
        }
        try {
            if (mediaRecorder != null) {
                mediaRecorder.stop();
            }
        } catch (Exception ignored) {
        } finally {
            releaseMediaRecorder();
        }
        if (pendingAudioFile != null && pendingAudioFile.exists() && pendingAudioFile.length() > 0) {
            try (FileInputStream fis = new FileInputStream(pendingAudioFile)) {
                byte[] bytes = new byte[(int) pendingAudioFile.length()];
                int read = fis.read(bytes);
                if (read > 0) {
                    String b64 = Base64.encodeToString(bytes, 0, read, Base64.NO_WRAP);
                    notifyAudioRecorded("data:audio/mp4;base64," + b64, "");
                    return;
                }
            } catch (Exception ignored) {}
        }
        notifyAudioRecorded("", "No audio captured. Please try recording again.");
    }

    private void releaseMediaRecorder() {
        if (mediaRecorder != null) {
            try { mediaRecorder.reset(); } catch (Exception ignored) {}
            try { mediaRecorder.release(); } catch (Exception ignored) {}
            mediaRecorder = null;
        }
    }

    private void notifyAudioRecorded(String dataUrl, String errorMsg) {
        if (webView == null) return;
        String js = "window.onNativeAudioRecorded && window.onNativeAudioRecorded("
                + JSONObject.quote(dataUrl != null ? dataUrl : "") + ", "
                + JSONObject.quote(errorMsg != null ? errorMsg : "") + ");";
        webView.evaluateJavascript(js, null);
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQ_RECORD_AUDIO) {
            boolean granted = grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED;
            if (granted) {
                notifyAudioRecorded("", "Microphone ready! Tap Record Voice (3s) to record.");
            } else {
                notifyAudioRecorded("", "Microphone permission denied.");
            }
        }
    }

    private void hideSystemUI() {
        View decorView = getWindow().getDecorView();
        decorView.setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_FULLSCREEN
        );
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            hideSystemUI();
        }
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            long now = System.currentTimeMillis();
            if (now - lastBackPressMs < 2000) {
                super.onBackPressed();
            } else {
                lastBackPressMs = now;
                android.widget.Toast.makeText(this, "Tap back again to exit", android.widget.Toast.LENGTH_SHORT).show();
            }
        }
    }

    @Override
    protected void onDestroy() {
        if (autoStopRunnable != null) {
            mainHandler.removeCallbacks(autoStopRunnable);
        }
        releaseMediaRecorder();
        if (tts != null) {
            tts.stop();
            tts.shutdown();
        }
        super.onDestroy();
    }
}
