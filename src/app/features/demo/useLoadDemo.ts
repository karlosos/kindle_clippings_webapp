import { useNavigate } from 'react-router-dom';

import { useAppDispatch } from '../../hooks';
import { setActiveSidebarItem } from '../../layout/sidebar/sidebarSlice';
import { loadBackup } from '../clippings/clippingsSlice';
import { clippings } from './demoClippings';

/** Replaces all highlights with the demo data and shows the books list. */
const useLoadDemo = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    return () => {
        dispatch(loadBackup(clippings));
        dispatch(setActiveSidebarItem('dashboard'));
        void navigate('/');
    };
};

export default useLoadDemo;
