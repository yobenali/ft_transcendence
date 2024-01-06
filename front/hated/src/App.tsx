import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Root from './component/Root';
import Home from './component/Home';
import Chat from './component/Chat';
import Game from './component/Game';
import Login from './component/Login';
import Settings from './component/Settings';
import ErrorPage from './component/ErrorPage';
import 'animate.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Root />}>
          {/* <Route index element={<Home />} /> */}
          <Route path="Home" element={<Home />} />
          <Route path="Chat" element={<Chat />} />
          <Route path="Game" element={<Game />} />
          <Route path="Login" element={<Login />} />
          <Route path="Settings" element={<Settings />} />
          <Route path="Error" element={<ErrorPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
