import { h, render } from 'preact';
import { emit } from '@create-figma-plugin/utilities';
import { App } from './components/App';
import { CSS } from './styles';

// Inject CSS as a plain string so @create-figma-plugin/build
// doesn't apply CSS-modules hashing to the class names.
const styleEl = document.createElement('style');
styleEl.textContent = CSS;
document.head.appendChild(styleEl);

render(<App />, document.body);

emit('UI_READY', undefined);
