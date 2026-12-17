import Router from './router/index';
import { useEffect } from 'react';
import { checkHealth } from './services/auth.service';
const App: React.FC = () => {
    useEffect(() => {
        const testConnection = async () => {
            try {
                const data = await checkHealth();
                console.log('Backend response:', data);
            } catch (error) {
                console.error('Backend connection failed:', error);
            }
        };
        testConnection();
    }, []);
    return (
        <div>
            <Router />
        </div>
    );
};

export default App;
