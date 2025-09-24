import { createBrowserRouter } from "react-router-dom";
import HomePage from "../../presentation/pages/HomePage/HomePage";
import DoctorsPage from "../../presentation/pages/DoctorPages/DoctorsPage/DoctorsPage";
import DoctorProfilePage from "../../presentation/pages/DoctorPages/DoctorProfilePage/DoctorProfilePage";
import MyAppointmentsPage from "../../presentation/pages/MyAppointmentsPage/MyAppointmentsPage";
import MainLayout from "../layout/MainLayout";
import LoginPage from "../../presentation/pages/LoginPage/LoginPage";
import RoleRoute from "./RoleRoute";
import CreateDoctorPage from "@/presentation/pages/AdminPages/CreateDoctorPage/CreateDoctorPage";
import MainAdminPage from "@/presentation/pages/AdminPages/MainAdminPage/MainAdminPage";
import SpecialtiesAdminPage from "@/presentation/pages/AdminPages/SpecialtiesAdminPage/SpecialtiesAdminPage";
import MainDoctorPage from "@/presentation/pages/DoctorPages/MainDoctorPage/MainDoctorPage";
import AdminEducationExperiencesPage from "@/presentation/pages/AdminPages/AdminEducationExperiencesPage/AdminEducationExperiencesPage";
import ForgotPasswordPage from "@/presentation/pages/ForgotPasswordPage/ForgotPasswordPage";
import ResetPasswordPage from "@/presentation/pages/ResetPasswordPage/ResetPasswordPage";
import SubscriptionTypePage from "@/presentation/pages/AdminPages/SubscriptionTypesPage/SubscriptionTypePage";
import { AdminDoctorsPage } from "@/presentation/pages/AdminPages/AdminDoctorsPage/AdminDoctorsPage";
import { AdminDoctorPage } from "@/presentation/pages/AdminPages/AdminDoctorPage/AdminDoctorPage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            { index: true, element: <HomePage /> },
            { path: "login", element: <LoginPage /> },
            { path: "forgot-password", element: <ForgotPasswordPage /> },
            { path: "reset-password", element: <ResetPasswordPage /> },
            { path: "doctors", element: <DoctorsPage /> },
            { path: "doctor/:name/:id", element: <DoctorProfilePage /> },
            {
                path: "appointments", element:
                    <RoleRoute allowedRoles={["patient"]}>
                        <MyAppointmentsPage />
                    </RoleRoute>
            },

            // admin routes
            {
                path: "admin", element:
                    <RoleRoute allowedRoles={["Admin"]}>
                        <MainAdminPage />
                    </RoleRoute>
            },
            {
                path: "admin/createdoctor", element:
                    <RoleRoute allowedRoles={["Admin"]}>
                        <CreateDoctorPage />
                    </RoleRoute>
            },
            {
                path: "admin/specialties",
                element: (
                    <RoleRoute allowedRoles={["Admin"]}>
                        <SpecialtiesAdminPage />
                    </RoleRoute>
                ),
            },
            {
                path: "admin/educationExperiences",
                element: (
                    <RoleRoute allowedRoles={["Admin"]}>
                        <AdminEducationExperiencesPage />
                    </RoleRoute>
                ),
            },
            {
                path: "admin/subscription-types",
                element: (
                    <RoleRoute allowedRoles={["Admin"]}>
                        <SubscriptionTypePage />
                    </RoleRoute>
                ),
            },
            {
                path: "admin/doctors",
                element: (
                    <RoleRoute allowedRoles={["Admin"]}>
                        <AdminDoctorsPage />
                    </RoleRoute>
                ),
            },
            {
                path: "admin/doctor/:slug",
                element: (
                    <RoleRoute allowedRoles={["Admin"]}>
                        <AdminDoctorPage />
                    </RoleRoute>
                ),
            },
            // doctor routes
            {
                path: "doctor", element:
                    <RoleRoute allowedRoles={["Doctor"]}>
                        <MainDoctorPage />
                    </RoleRoute>
            },
        ],
    },
]);
