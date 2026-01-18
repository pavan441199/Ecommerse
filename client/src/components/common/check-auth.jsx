import { useLocation ,Navigate } from "react-router-dom";
const CheckAuth  = ({ isAuthenticated, user, children }) => {

    const location = useLocation();
    if (!isAuthenticated && !(location.pathname.includes("/login") || location.pathname.includes("/register"))) {
        return <Navigate to="/auth/login" replace />
    }

    if (isAuthenticated && (location.pathname.includes("/login") || location.pathname.includes("/register"))) {
        if(user?.role === "admin"){
            return <Navigate to="/admin/dashboard" replace />
        }else{
            return <Navigate to="/shop/home" replace />
        }
    }

    if(isAuthenticated && (user?.role !== "admin" && location.pathname.includes("/admin"))){
        return <Navigate to="/shop/home" replace />
    }

    if(isAuthenticated && (user?.role !== "user" && location.pathname.includes("/shop"))){
        return <Navigate to="/admin/dashboard" replace />
    }

  return (
  <div>
    {children}
  </div>
);

}

export default CheckAuth ;




