import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import AccountTypeSelect from './pages/SelectAccountType';
import ForgotPassword from './pages/ForgotPassword';
import VerifyCode from './pages/CodeVerification';
import Explore from './pages/Explore';
import AssetDetail from './pages/AssetDetail';
import Learn from './pages/Learn';
import CryptoBasics from './pages/CryptoBasics';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/explore" element={<Explore />} />
      <Route path="/market-stats" element={<AssetDetail />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/account-type" element={<AccountTypeSelect />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/verify" element={<VerifyCode />} />
      <Route path="/learn" element={<Learn />} />
      <Route path="/learn/crypto-basics" element={<CryptoBasics />} />
    </Routes>
  );
};

export default App;
