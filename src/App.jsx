// src/App.jsx
import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { Box } from "@mui/material";
import Header from "./components/layout/Header";
import DrawerMenu from "./components/layout/DrawerMenu";
import StudentsAdmin from "./pages/admin/StudentsAdmin";

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
    console.log("Drawer toggled:", !mobileOpen);
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Header onMenuClick={handleDrawerToggle} />
      <DrawerMenu mobileOpen={mobileOpen} onClose={handleDrawerToggle} />
      <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
        <Routes>
          {/* ✅ Home page */}
          <Route path="/" element={<StudentsAdmin />} />

          {/* Other routes */}
          <Route path="/students" element={<StudentsAdmin />} />
          <Route path="/admin/admins" element={<StudentsAdmin />} />
        </Routes>
      </Box>
    </Box>
  );
}

export default App;
