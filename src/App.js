import './App.css';
import Header from './components/Header/Header';
import PersonalPage from './pages/Profile/PersonalPage';
import ProfileCandidatePage from './pages/Profile/ProfileCandidatePage';
import ProfileCompanyPage from './pages/Profile/ProfileCompanyPage';
import LoginPage from './pages/Authentication/LoginPage';
import RegisterPage from './pages/Authentication/RegisterPage';
import ChangePasswordPage from './pages/Authentication/ChangePasswordPage';


function App() {
  return (
    <div className="App">
      <ChangePasswordPage />
    </div>
  );
}

export default App;
