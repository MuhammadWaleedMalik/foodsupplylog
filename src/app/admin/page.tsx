// src/app/admin/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaUserShield, FaTrashAlt, FaBan, FaCheck, FaSave, FaEnvelope, FaPhoneAlt, FaUsers, FaCog, FaEye } from "react-icons/fa";
import { useAuth } from "@/context/AuthContext";

export default function AdminDashboard() {
  const { user, loading, showToast } = useAuth();
  const router = useRouter();

  const [usersList, setUsersList] = useState<any[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(true);

  // Settings form
  const [settings, setSettings] = useState({
    email: "",
    phone: "",
  });
  const [savingSettings, setSavingSettings] = useState(false);

  // Verify Admin Access
  useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) {
      showToast("Access restricted to system administrators.", "error");
      router.push("/login");
    }
  }, [user, loading, router, showToast]);

  // Fetch Users and Settings
  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/admin/users");
      if (res.ok) {
        const data = await res.json();
        setUsersList(data);
      }
    } catch (err) {
      showToast("Failed to retrieve user accounts.", "error");
    } finally {
      setLoadingUsers(false);
    }
  };

  const fetchSettings = async () => {
    try {
      const res = await fetch("/api/settings");
      if (res.ok) {
        const data = await res.json();
        setSettings({ email: data.email || "", phone: data.phone || "" });
      }
    } catch (err) {
      console.error("Failed to load settings:", err);
    }
  };

  useEffect(() => {
    if (user && user.role === "admin") {
      fetchUsers();
      fetchSettings();
    }
  }, [user]);

  // Handle Seize/Restore subscription
  const handleToggleSubscription = async (email: string, currentActive: boolean) => {
    const action = currentActive ? "seize" : "restore";
    if (!confirm(`Are you sure you want to ${action} this user's subscription package?`)) {
      return;
    }

    try {
      const res = await fetch("/api/admin/seize-subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, action }),
      });

      const data = await res.json();

      if (res.ok) {
        showToast(`Subscription plan successfully ${action}d!`, "success");
        // Refresh users list
        fetchUsers();
      } else {
        showToast(data.error || "Failed to alter subscription state.", "error");
      }
    } catch (err) {
      showToast("Network failure toggle action.", "error");
    }
  };

  // Handle Delete User
  const handleDeleteUser = async (email: string) => {
    if (!confirm(`CAUTION: Are you sure you want to delete user profile for "${email}"? This action is permanent.`)) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/users?email=${encodeURIComponent(email)}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (res.ok) {
        showToast("User profile deleted permanently.", "success");
        fetchUsers();
      } else {
        showToast(data.error || "Failed to delete user profile.", "error");
      }
    } catch (err) {
      showToast("Network failure during deletion.", "error");
    }
  };

  // Handle Save Settings
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings.email || !settings.phone) {
      showToast("Settings fields cannot be empty.", "error");
      return;
    }

    setSavingSettings(true);

    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });

      const data = await res.json();

      if (res.ok) {
        showToast("Website contact configurations saved live!", "success");
      } else {
        showToast(data.error || "Failed to update configurations.", "error");
      }
    } catch (err) {
      showToast("Network failure during settings save.", "error");
    } finally {
      setSavingSettings(false);
    }
  };

  if (loading || !user || user.role !== "admin") {
    return (
      <div className="w-full min-h-screen bg-[#fcfbf9] flex items-center justify-center text-[#947854] font-bold">
        Checking admin authentication node...
      </div>
    );
  }

  return (
    <div className="w-full bg-[#fcfbf9] text-black min-h-screen py-12 select-none">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl space-y-12">
        
        {/* Title / Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#e7e5e4] pb-6">
          <div className="space-y-1">
            <span className="text-[12px] font-black tracking-[0.2em] text-[#947854] uppercase">Control Panel</span>
            <h1 className="text-3xl font-black uppercase tracking-tight flex items-center gap-2 text-stone-900">
              <FaUserShield className="text-[#947854]" /> Admin Dashboard
            </h1>
            <p className="text-gray-500 font-medium text-[13px]">
              Oversee wholesale partners, temporarily seize subscription packages, and alter global contact credentials.
            </p>
          </div>
          <div className="bg-[#947854]/10 text-[#947854] px-4.5 py-1.5 rounded-full border border-[#947854]/25 text-[11px] font-black uppercase tracking-widest">
            Logged in: {user.name}
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main User List Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white border border-[#e7e5e4] rounded-3xl p-6 shadow-sm space-y-6">
              <div className="flex justify-between items-center border-b border-stone-100 pb-4">
                <h2 className="text-lg font-black uppercase text-stone-900 flex items-center gap-2 leading-none">
                  <FaUsers className="text-[#947854]" /> Wholesale Partners Log ({usersList.length})
                </h2>
                <button 
                  onClick={fetchUsers} 
                  className="h-8 px-4 rounded-full border border-stone-200 text-[11px] font-bold text-stone-600 hover:text-black hover:border-black transition-colors"
                >
                  Reload Logs
                </button>
              </div>

              {loadingUsers ? (
                <div className="text-center py-16 text-stone-400 font-bold">
                  Loading user accounts...
                </div>
              ) : usersList.length === 0 ? (
                <div className="text-center py-16 text-stone-400 font-bold">
                  No wholesale buyer profiles registered.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-[12.5px]">
                    <thead>
                      <tr className="bg-[#f5f5f4] text-black font-black uppercase border-b border-[#e7e5e4]">
                        <th className="p-3 pl-4">Partner Profile</th>
                        <th className="p-3">Contact Details</th>
                        <th className="p-3">Exp / Age</th>
                        <th className="p-3">Plan / Status</th>
                        <th className="p-3 pr-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e7e5e4] font-medium text-stone-700">
                      {usersList.map((u) => {
                        const hasSub = u.subscription && u.subscription.plan;
                        const subActive = hasSub && u.subscription.active;

                        return (
                          <tr key={u.email} className="hover:bg-stone-50 transition-colors">
                            {/* Profile Info */}
                            <td className="p-3 pl-4">
                              <span className="font-bold text-stone-950 block">{u.name}</span>
                              <span className="text-[10px] text-stone-400 font-semibold block uppercase">ID: {u.id.substring(0, 8)}</span>
                            </td>

                            {/* Contact Info */}
                            <td className="p-3">
                              <span className="font-bold text-stone-900 block">{u.fullName}</span>
                              <span className="text-[11px] text-stone-500 block">{u.email}</span>
                            </td>

                            {/* Exp / Age */}
                            <td className="p-3">
                              <span className="text-stone-900 block">Exp: {u.experience} yrs</span>
                              <span className="text-stone-500 block">Age: {u.age}</span>
                            </td>

                            {/* Plan & Status */}
                            <td className="p-3">
                              {hasSub ? (
                                <div className="space-y-1">
                                  <span className="bg-[#947854]/10 text-[#947854] border border-[#947854]/25 text-[10px] font-black px-2 py-0.5 rounded-full uppercase inline-block">
                                    {u.subscription.plan}
                                  </span>
                                  <div className="flex items-center gap-1">
                                    <span className={`w-2 h-2 rounded-full ${subActive ? "bg-emerald-500" : "bg-rose-500"}`}></span>
                                    <span className={`text-[10px] font-black uppercase ${subActive ? "text-emerald-600" : "text-rose-600"}`}>
                                      {subActive ? "Active" : "Suspended"}
                                    </span>
                                  </div>
                                </div>
                              ) : (
                                <span className="text-stone-400 italic">None</span>
                              )}
                            </td>

                            {/* Actions */}
                            <td className="p-3 pr-4 text-right">
                              <div className="flex items-center justify-end gap-2">
                                {hasSub && (
                                  <button
                                    onClick={() => handleToggleSubscription(u.email, subActive)}
                                    className={`inline-flex h-7.5 px-3 items-center justify-center rounded-lg text-[10px] font-black uppercase tracking-wider transition-all shadow-sm cursor-pointer ${
                                      subActive
                                        ? "bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200"
                                        : "bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200"
                                    }`}
                                    title={subActive ? "Suspend subscription plan" : "Restore subscription plan"}
                                  >
                                    {subActive ? (
                                      <>
                                        <FaBan className="mr-1 text-[8px]" /> Seize
                                      </>
                                    ) : (
                                      <>
                                        <FaCheck className="mr-1 text-[8px]" /> Restore
                                      </>
                                    )}
                                  </button>
                                )}
                                <button
                                  onClick={() => handleDeleteUser(u.email)}
                                  className="inline-flex h-7.5 w-7.5 items-center justify-center rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 transition-all cursor-pointer"
                                  title="Delete User"
                                >
                                  <FaTrashAlt className="text-[10.5px]" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar - Web Settings */}
          <div className="space-y-6">
            <div className="bg-white border border-[#e7e5e4] rounded-3xl p-6 shadow-sm space-y-6">
              <h2 className="text-lg font-black uppercase text-stone-900 flex items-center gap-2 border-b border-stone-100 pb-4 leading-none">
                <FaCog className="text-[#947854]" /> Global Web Contacts
              </h2>

              <form onSubmit={handleSaveSettings} className="space-y-5">
                
                {/* Contact Email */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-stone-600" htmlFor="settingsEmail">
                    Main Contact Email
                  </label>
                  <div className="relative">
                    <input 
                      type="email"
                      required
                      id="settingsEmail"
                      value={settings.email}
                      onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                      className="w-full h-11 bg-[#fcfbf9] border border-[#e7e5e4] focus:border-[#947854] outline-none rounded-xl pl-10 pr-4 text-[13px] font-medium transition-colors"
                      placeholder="e.g. info@company.co.uk"
                    />
                    <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 text-[12px]" />
                  </div>
                </div>

                {/* Contact Phone */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-stone-600" htmlFor="settingsPhone">
                    Main Contact Phone
                  </label>
                  <div className="relative">
                    <input 
                      type="text"
                      required
                      id="settingsPhone"
                      value={settings.phone}
                      onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                      className="w-full h-11 bg-[#fcfbf9] border border-[#e7e5e4] focus:border-[#947854] outline-none rounded-xl pl-10 pr-4 text-[13px] font-medium transition-colors"
                      placeholder="e.g. +44 7448 651300"
                    />
                    <FaPhoneAlt className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 text-[12px]" />
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={savingSettings}
                  className="w-full h-11 bg-[#947854] hover:bg-[#836947] disabled:bg-stone-300 text-white font-bold rounded-xl text-[12px] uppercase tracking-wider shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {savingSettings ? (
                    <div className="w-5 h-5 rounded-full border-2 border-white/20 border-t-white animate-spin"></div>
                  ) : (
                    <>
                      <FaSave /> Save Changes Live
                    </>
                  )}
                </button>

              </form>
            </div>
            
            {/* Admin quick tip */}
            <div className="bg-[#947854]/5 border border-[#947854]/15 rounded-3xl p-5 space-y-2.5">
              <span className="text-[11px] font-black text-[#947854] tracking-wider block uppercase">SYSTEM NOTE</span>
              <p className="text-[11.5px] text-gray-500 leading-relaxed font-semibold">
                Changing the global contact email or phone number will dynamically update them inside the header, mobile drawer, and contact pages immediately across all connected client nodes.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
