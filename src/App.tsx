import { Provider } from 'react-redux';
import { store } from './store/store';
import ShoppingApp from './components/ShoppingApp/ShoppingApp';

function App() {
  return (
    <Provider store={store}>
      <ShoppingApp />
    </Provider>
  );
}

export default App;
