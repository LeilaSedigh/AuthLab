import { createRoot } from 'react-dom/client';
import 'antd/dist/reset.css';
import '@fontsource-variable/vazirmatn';
import './assets/styles/main.scss';

import App from './App';
import ReactQueryProvider from './providers/ReactQueryProvider';

createRoot(document.getElementById('root')!).render(
    <ReactQueryProvider>
        <App />
    </ReactQueryProvider>,
);
