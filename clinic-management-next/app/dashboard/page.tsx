"use client";

import { useState, useEffect, useRef } from "react";

interface User {
  ownerName?: string;
  clinicName?: string;
  email?: string;
  phone?: string;
  address?: string;
  role?: string;
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [logo, setLogo] = useState<string | null>(null);
  const [profilePic, setProfilePic] = useState<string | null>(null);
  const [showLogoMenu, setShowLogoMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const logoInputRef = useRef<HTMLInputElement>(null);
  const profileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");

    if (!token || !userData) {
      window.location.href = "/";
      return;
    }

    setUser(JSON.parse(userData));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  // Clinic Logo handlers
  const handleLogoClick = () => setShowLogoMenu((prev) => !prev);
  const handleLogoOption = (action: "change" | "delete") => {
    if (action === "change") logoInputRef.current?.click();
    else if (action === "delete") setLogo(null);
    setShowLogoMenu(false);
  };
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setLogo(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  // Profile Picture handlers
  const handleProfileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setProfilePic(reader.result as string);
      reader.readAsDataURL(file);
    }
    setShowProfileMenu(false);
  };

  if (!user)
    return (
      <div className="flex items-center justify-center h-screen text-lg">
        Loading...
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center relative">
          <div className="flex items-center gap-4 relative">
            {/* Clinic Logo */}
            <div className="relative">
              <div
                className="cursor-pointer w-12 h-12 flex items-center justify-center"
                onClick={handleLogoClick}
              >
                {logo ? (
                  <img src={logo} alt="Clinic Logo" className="w-12 h-12 rounded-full" />
                ) : (
                  <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center text-white font-bold">
                    {user.clinicName?.charAt(0)}
                  </div>
                )}
              </div>

              {showLogoMenu && (
                <div className="absolute top-full mt-2 left-0 bg-white shadow-lg rounded-md border border-gray-200 w-32 z-50">
                  <button
                    onClick={() => handleLogoOption("change")}
                    className="w-full text-left px-3 py-2 hover:bg-gray-100"
                  >
                    Change
                  </button>
                  <button
                    onClick={() => handleLogoOption("delete")}
                    className="w-full text-left px-3 py-2 hover:bg-gray-100 text-red-600"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>

            <span className="text-2xl font-bold text-blue-700">{user.clinicName}</span>
          </div>

          {/* Profile Icon */}
          <div className="relative ml-4">
            <button
              onClick={() => setShowProfileMenu((prev) => !prev)}
              className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center overflow-hidden"
            >
              {profilePic ? (
                <img src={profilePic} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <span className="text-white text-xl">👤</span>
              )}
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-40 bg-white border shadow-md rounded-md z-50">
                <button
                  onClick={() => profileInputRef.current?.click()}
                  className="w-full text-left px-3 py-2 hover:bg-gray-100 flex items-center gap-2"
                >
                  <span className="text-sm">📷</span> My Profile
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-3 py-2 hover:bg-gray-100 text-red-600"
                >
                  Logout
                </button>
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              ref={profileInputRef}
              className="hidden"
              onChange={handleProfileUpload}
            />
          </div>

          {/* Hidden Clinic Logo input */}
          <input
            type="file"
            accept="image/*"
            ref={logoInputRef}
            className="hidden"
            onChange={handleLogoUpload}
          />
        </div>
      </nav>

      {/* Dashboard Content */}
      <div className="pt-28 max-w-6xl mx-auto px-6 space-y-6">
        {/* Welcome Section */}
        <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Welcome, {user.ownerName}</h1>
            <p className="text-gray-600">Clinic: {user.clinicName}</p>
            <p className="text-gray-600">Email: {user.email}</p>
            <p className="text-gray-600">Phone: {user.phone}</p>
            <p className="text-gray-600">Address: {user.address}</p>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Create Clinic Website", desc: "Use available templates to create your clinic website." },
            { title: "Update Template", desc: "Modify the website template according to your requirements." },
            { title: "Upload Content", desc: "Upload medicine, doctor, staff profiles, branding, etc." },
            { title: "Online Appointment Scheduler", desc: "Schedule appointments online (Demo)." },
            { title: "Prescription Generator", desc: "Generate prescriptions quickly for patients." },
            { title: "Invoice / Bill Generator", desc: "Generate bills and invoices for services." },
            { title: "Patient Record Manager", desc: "Manage patient records (Lite Version)." },
            { title: "Clinic Profit Calculator", desc: "Calculate profit for your clinic easily." },
            { title: "Doctor Shift Planner", desc: "Plan doctor shifts efficiently." },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition cursor-pointer"
            >
              <h3 className="text-lg font-semibold text-blue-600 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
