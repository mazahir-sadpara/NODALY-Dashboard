import { Route, Routes, Navigate } from "react-router-dom"
import DashboardLayout from "../layouts/DashboardLayout"
import DashboardHome from "../pages/dashboard/DashboardHome"
import Users from "../pages/dashboard/Users"
import Cases from "../pages/dashboard/Cases"
import Assessments from "../pages/dashboard/Assessments"
import Subscription from "../pages/dashboard/Subscription"
import Analytics from "../pages/dashboard/Analytics"
import Data from "../pages/dashboard/Data"
import Insights from "../pages/dashboard/Insights"
import Profile from "../pages/dashboard/Profile"
import Logout from "../pages/dashboard/Logout"
import StaffDetail from "../pages/dashboard/StaffDetail"
import ClientDetail from "../pages/dashboard/ClientDetail"

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardLayout/>}>
            <Route index element={<DashboardHome/>}/>
            <Route path="users" element={<Users/>}/>
            <Route path="cases" element={<Cases/>}/>
            <Route path="assessments" element={<Assessments/>}/>
            <Route path="subscription" element={<Subscription/>}/>
            <Route path="analytics" element={<Analytics/>}/>
            <Route path="data" element={<Data/>}/>
            <Route path="insights" element={<Insights/>}/>
            <Route path="profile" element={<Profile/>}/>
            <Route path="logout" element={<Logout/>}/>
            <Route path="users/:id" element={<StaffDetail/>} />
            <Route path="client-detail" element={<ClientDetail/>} />
        </Route>
    </Routes>
  )
}

export default AppRoutes
