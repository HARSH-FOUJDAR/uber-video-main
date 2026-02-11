import React, { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const CaptainLogout = () => {
  const navigate = useNavigate();

  // Base URL for Localhost 3000
  const BASE_URL = "http://localhost:3000";

  useEffect(() => {
    const token = localStorage.getItem("token"); // Ya 'captain-token' jo aap use kar rahe ho

    axios
      .get(`${BASE_URL}/captains/logout`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        if (response.status === 200) {
          // Token remove karke login par bhej rahe hain
          localStorage.removeItem("token");
          navigate("/captain-login");
        }
      })
      .catch((error) => {
        console.error("Logout failed:", error);
        // Agar error aaye tab bhi token hata kar login par bhej dena safe rehta hai
        localStorage.removeItem("token");
        navigate("/captain-login");
      });
  }, [navigate]);

  return (
    <div className="h-screen flex items-center justify-center">
      <p className="text-lg font-semibold">Logging out...</p>
    </div>
  );
};

export default CaptainLogout;
