import { useMutation, useQueryClient } from '@tanstack/react-query';
import { logout } from '../services/auth.service';
import { useNavigate } from 'react-router-dom';

export const useLogout = () => {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: logout,

        onSuccess: async () => {
            await queryClient.cancelQueries({ queryKey: ['auth'] });

            queryClient.setQueryData(['auth'], null);

            navigate('/login', { replace: true });
        },
    });
};
