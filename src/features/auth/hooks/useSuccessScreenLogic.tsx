import { useDispatch } from 'react-redux';
import { setIsLoggedIn } from '../state/auth_slice';

export const useSuccessScreenLogic = () => {
  const dispatch = useDispatch();
  const handleExplore = () => {
    dispatch(setIsLoggedIn(true));
    
  };

  return {
    handleExplore,
  };
};
