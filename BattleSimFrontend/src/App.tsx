import { RouterProvider } from 'react-router';
import { router } from './components/Router';
import './App.css'
import { BattleProvider } from './components/Context';

function App() {
  return (
  <BattleProvider>
    <RouterProvider router={router} />
  </BattleProvider>
  );
}
export default App
