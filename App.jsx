import React, { useRef, useState, useCallback } from 'react';
import { StyleSheet, View, SafeAreaView, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';
import { StatusBar } from 'expo-status-bar';

const App = () => {
  const webViewRef = useRef(null);
  const [loading, setLoading] = useState(true);

  // Page Agent injection script - MEMO ile sabitle
  const pageAgentScript = `
    (function() {
      var s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/page-agent@1.5.11/dist/iife/page-agent.demo.js?t=' + Math.random();
      s.setAttribute('crossorigin', 'true');
      s.type = 'text/javascript';
      s.onload = function() {
        console.log('PageAgent script loaded!');
        window.ReactNativeWebView.postMessage(JSON.stringify({
          type: 'pageAgentLoaded',
          status: 'success'
        }));
      };
      s.onerror = function() {
        console.error('PageAgent script failed to load');
        window.ReactNativeWebView.postMessage(JSON.stringify({
          type: 'pageAgentLoaded',
          status: 'error'
        }));
      };
      document.body.appendChild(s);
    })();
    true;
  `;

  const injectedJavaScriptBeforeContentLoaded = `
    window.isPageAgentReady = false;
  `;

  // useCallback ile fonksiyonları sabitle - her render'da yeniden oluşmasın
  const handleMessage = useCallback((event) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      console.log('Message from WebView:', data);
      
      if (data.type === 'pageAgentLoaded') {
        console.log('Page Agent loaded with status:', data.status);
      }
    } catch (error) {
      console.log('Raw message:', event.nativeEvent.data);
    }
  }, []);

  const handleLoadEnd = useCallback(() => {
    setLoading(false);
    if (webViewRef.current) {
      webViewRef.current.injectJavaScript(pageAgentScript);
    }
  }, [pageAgentScript]);

  const handleLoadStart = useCallback(() => {
    setLoading(true);
  }, []);

  const handleError = useCallback((syntheticEvent) => {
    const { nativeEvent } = syntheticEvent;
    console.warn('WebView error: ', nativeEvent);
  }, []);

  const handleHttpError = useCallback((syntheticEvent) => {
    const { nativeEvent } = syntheticEvent;
    console.warn('HTTP error: ', nativeEvent);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      
      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0000ff" />
        </View>
      )}
      
      <WebView
        ref={webViewRef}
        source={{ uri: 'https://www.google.com' }}
        style={styles.webview}
        injectedJavaScriptBeforeContentLoaded={injectedJavaScriptBeforeContentLoaded}
        onMessage={handleMessage}
        onLoadEnd={handleLoadEnd}
        onLoadStart={handleLoadStart}
        onError={handleError}
        onHttpError={handleHttpError}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        allowsInlineMediaPlayback={true}
        mediaPlaybackRequiresUserAction={false}
        mixedContentMode="always"
        thirdPartyCookiesEnabled={true}
        sharedCookiesEnabled={true}
        // ÖNEMLİ: WebView'ı cache'le, yeniden oluşturma
        cacheEnabled={true}
        cacheMode="LOAD_DEFAULT"
        // ÖNEMLİ: Sayfa geçmişini koru
        setSupportMultipleWindows={false}
        // Android için önemli optimizasyonlar
        androidLayerType="hardware"
        androidHardwareAccelerationDisabled={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  webview: {
    flex: 1,
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    zIndex: 999,
  },
});

export default App;
