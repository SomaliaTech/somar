import { StatusBar } from 'expo-status-bar';
import { Navigations } from './Navigations/StackNavigation';
import { Provider } from 'react-redux';
import { store } from './redux/store';
export default function App() {
  return (
    <Provider store={store} >
      <Navigations/>
      <StatusBar style="auto" />
    </Provider>
  );
}

