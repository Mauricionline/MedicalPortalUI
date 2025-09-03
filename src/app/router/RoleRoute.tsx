import { Navigate } from "react-router-dom";
import { useAuthStore } from "@/infrastructure/storage/authStore";
import { ReactNode } from "react";

type Props = {
    allowedRoles: string[];
    children: ReactNode;
};

export default function RoleRoute({ allowedRoles, children }: Props) {
    const user = useAuthStore((state) => state.user);

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (!allowedRoles.includes(user.role.name)) {
        return <Navigate to="/" replace />;
    }

    return <>{children}</>;
}