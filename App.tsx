import { StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';

function App() {
  return (
    <View style={styles.container}> 
      <WebView
        mediaPlaybackRequiresUserAction={false}
        allowsInlineMediaPlayback={true}
        allowsFullscreenVideo={true}
        source={{ uri: 'https://testvideoplayback.pages.dev/' }}
        incognito={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
