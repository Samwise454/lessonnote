import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios'; // Or import your custom 'api' file if you made one
import { formatJoinedDate } from '../utils/formatDate';
// import { useNavigate } from 'react-router-dom';
// import countries from 'world-countries';

// 1. Create the Context storage container
const AuthSystem = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState("");
  const [profile, setProfile] = useState([]);// client profile data gets stored here globally
  const [dateJoined, setDateJoined] = useState("-");
  const url = `${import.meta.env.VITE_API_BASE_URL}`;
  const [country, setCountry] = useState([]);
  const [myDash, setMyDash] = useState(localStorage.getItem("asubebDash"));// this is to remember the last dash visited, edit it to your site name
  const [notifData, setNotifData] = useState([]);

  // let's fetch user profile on page load
  const fetchProfile = useCallback(async (user, role) => {
      let data = { user, role };
      try {
          const response = await axios.post(url + 'getprofile.php', JSON.stringify(data));
          if (response.status === 200 && response.data.code === "200") {
              setProfile(response.data.msg);
              
              // Date formatting logic
              let rawDate = response.data.msg.joined;
              setDateJoined(formatJoinedDate(rawDate));
          }
      } catch (err) {
          setProfile([]);
          setDateJoined('');
      }
  }, [url]);

  // Run verification on page load/refresh
  useEffect(() => {
    const verifyUserSession = async () => {
      try {
        const response = await axios.get(url+'verify.php', {
          withCredentials: true // Sends the secure cookie automatically
        });

        // console.log(response.data)

        if (response.data.code === "200") {
          setUser(response.data.msg.userCode); // Save user data (e.g. user ID) to state
          setRole(response.data.msg.role);
        } 
        else {
          setUser(null);
        }
      } catch (error) {
        setUser(null); // Clear state if token is missing, expired, or invalid
      } finally {
        setLoading(false); // Stop showing the loading screen
      }
    };

    // verifyUserSession();

    // This is immediately available without any useEffect or fetch delays
    // const countryOptions = countries.map(c => ({
    //     name: c.name.common,
    //     code: c.cca2
    // })).sort((a, b) => a.name.localeCompare(b.name));

    // setCountry(countryOptions);
  }, []);

  //fetch notification data
  useEffect(() => {
    let data = {
      userId: user
    };

    const getNotificationData = async() => {
      try {
        const response = await axios.post(url+"getnotficationdata.php", JSON.stringify(data));
        // console.log(response.data)
        if (response.status === 200) {
          setNotifData(response.data.msg);
        }
        else {
          setNotifData([]);
        }
      } catch (err) {
        setNotifData([]);
      }
    }

    // getNotificationData();
  }, [user]);

  // LOGOUT FUNCTION HERE
  const logout = async () => {
    // try {
    //   // logout endpoint to clear the HTTP-Only cookie
    //     const response =  await axios.post(url+'logout.php', {}, {
    //         withCredentials: true // Essential to send the cookie along for destruction
    //     });
    // } catch (error) {
    //     // console.error("Logout request failed:", error);
    // } finally {
    //   // Always clear local React state and reset permissions regardless of API success
    //   setUser(null);
    // }
  };

  // 3. Provide state and loading data globally to your app tree
  return (
    <AuthSystem.Provider value={
        { 
          user, setUser, loading, logout, role, setRole, fetchProfile, profile, country, myDash, setMyDash, notifData, dateJoined
        }}>
      {children}
    </AuthSystem.Provider>
  );
};

// 4. Create a clean, custom hook so other components can access this data easily
export const useAuth = () => useContext(AuthSystem);
