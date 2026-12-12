import { Alert, Linking } from 'react-native';

export async function openOriginalArticle(url: string): Promise<void> {
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert("Can't open link", 'No app is available to open this article.');
  }
}
