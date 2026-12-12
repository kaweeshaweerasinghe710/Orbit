
import { AppRegistry, type RootTag } from 'react-native';
import featherFont from '@react-native-vector-icons/feather/fonts/Feather.ttf';
import App from '../src/app/App';
import { name as appName } from '../app.json';

// On native the Feather font is bundled with the app; the browser has to load it.
const fontStyle = document.createElement('style');
fontStyle.textContent = `@font-face { font-family: 'Feather'; src: url(${featherFont}) format('truetype'); }`;
document.head.appendChild(fontStyle);

const root = document.getElementById('root');
if (!root) {
  throw new Error('Missing #root element in web/index.html');
}

AppRegistry.registerComponent(appName, () => App);
AppRegistry.runApplication(appName, {
  initialProps: {},
  // react-native-web takes a DOM element; the types (from React Native) expect a number.
  rootTag: root as unknown as RootTag,
});
