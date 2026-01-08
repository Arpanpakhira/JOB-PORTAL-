import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { showLoading, hideLoading } from "../../redux/features/alertSlice";
import axios from "axios";
import { setUser } from "../../redux/features/auth/authSlice";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    const getUser = async () => {
      try {
        dispatch(showLoading());

        const { data } = await axios.post(
          "/api/v1/user/getUser",
          {},
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        dispatch(hideLoading());

        if (data.success) {
          dispatch(setUser(data.data));
        } else {
          localStorage.clear();
        }
      } catch (error) {
        localStorage.clear();
        dispatch(hideLoading());
        console.error(error);
      }
    };

    if (!user && localStorage.getItem("token")) {
      getUser();
    }
  }, [user, dispatch]); // ✅ IMPORTANT

  // 🚨 Redirect logic MUST be here
  if (!localStorage.getItem("token")) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default PrivateRoute;
