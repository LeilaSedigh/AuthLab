import { useMutation } from "@tanstack/react-query"
import { logout } from "../services/auth.service";
import { useNavigate } from "react-router-dom";

export const useLogout = () => {
    const navigate = useNavigate();
    return useMutation({
        mutationFn: logout,

        onSuccess: () => {
            navigate("/login");
        },
    });
};