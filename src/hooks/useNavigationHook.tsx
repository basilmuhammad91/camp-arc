import { useNavigate } from 'react-router-dom';

const useNavigationHook = () => {
  const navigate = useNavigate();

  const redirectToLogin = () => {
    navigate('/');
  };

  return {
    navigate,
    redirectToLogin,
    // Add any other navigation-related functions you may need
  };
};

export default useNavigationHook;