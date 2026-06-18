// src/app/register/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { FaBuilding, FaUserAlt, FaLock, FaUserPlus, FaFileAlt, FaBriefcase, FaIdCard } from "react-icons/fa";
import { useAuth } from "@/context/AuthContext";

export default function Register() {
  const { signup } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    fullName: "",
    description: "",
    experience: "",
    age: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, password, fullName, description, experience, age } = formData;

    if (!name || !email || !password || !fullName || !description || !experience || !age) {
      alert("Please fill in all fields.");
      return;
    }

    setSubmitting(true);
    const result = await signup({
      name,
      email,
      password,
      fullName,
      description,
      experience: Number(experience),
      age: Number(age),
    });
    
    if (!result.success) {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-[#fcfbf9] text-black min-h-screen py-20 flex justify-center items-center select-none">
      <div className="w-full max-w-lg bg-white border border-[#e7e5e4] rounded-3xl p-8 shadow-md relative overflow-hidden">
        
        {/* Accent Top Line */}
        <div className="absolute top-0 left-0 w-full h-[4px] bg-[#947854]"></div>

        <div className="text-center space-y-2 mb-8">
          <span className="text-[11px] font-black tracking-[0.2em] text-[#947854] uppercase">B2B REGISTER</span>
          <h1 className="text-2xl font-black uppercase tracking-tight text-stone-900">CREATE PARTNER PROFILE</h1>
          <p className="text-[12px] text-gray-500 font-medium leading-relaxed">
            Submit your business particulars to request a wholesale trade account and credit limit approval.
          </p>
        </div>

        {submitting ? (
          <div className="bg-[#947854]/10 border border-[#947854]/30 rounded-2xl p-8 text-center space-y-3 text-[#947854]">
            <div className="w-8 h-8 rounded-full border-2 border-[#947854]/20 border-t-[#947854] animate-spin mx-auto"></div>
            <h3 className="font-bold text-[15px] uppercase tracking-wider">CREATING PROFILE...</h3>
            <p className="text-[12px] text-gray-600 leading-relaxed">
              Registering wholesale profile and generating secure credentials node. Please wait...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-stone-600" htmlFor="name">Username / Business Name</label>
                <div className="relative">
                  <input 
                    type="text" 
                    required 
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full h-11 bg-[#fcfbf9] border border-[#e7e5e4] focus:border-[#947854] outline-none rounded-xl pl-10 pr-4 text-[13px] font-medium transition-colors"
                    placeholder="e.g. Bulk Foods Ltd"
                  />
                  <FaBuilding className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 text-[12px]" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-stone-600" htmlFor="fullName">Contact Full Name</label>
                <div className="relative">
                  <input 
                    type="text" 
                    required 
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full h-11 bg-[#fcfbf9] border border-[#e7e5e4] focus:border-[#947854] outline-none rounded-xl pl-10 pr-4 text-[13px] font-medium transition-colors"
                    placeholder="e.g. Jane Smith"
                  />
                  <FaUserAlt className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 text-[12px]" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-stone-600" htmlFor="email">Work Email</label>
                <input 
                  type="email" 
                  required 
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full h-11 bg-[#fcfbf9] border border-[#e7e5e4] focus:border-[#947854] outline-none rounded-xl px-4 text-[13px] font-medium transition-colors"
                  placeholder="purchaser@company.co.uk"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-stone-600" htmlFor="password">Create Password</label>
                <div className="relative">
                  <input 
                    type="password" 
                    required 
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full h-11 bg-[#fcfbf9] border border-[#e7e5e4] focus:border-[#947854] outline-none rounded-xl pl-10 pr-4 text-[13px] font-medium transition-colors"
                    placeholder="••••••••••••"
                  />
                  <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 text-[12px]" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-stone-600" htmlFor="experience">Experience (Years)</label>
                <div className="relative">
                  <input 
                    type="number" 
                    required 
                    min={0}
                    id="experience"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    className="w-full h-11 bg-[#fcfbf9] border border-[#e7e5e4] focus:border-[#947854] outline-none rounded-xl pl-10 pr-4 text-[13px] font-medium transition-colors"
                    placeholder="e.g. 5"
                  />
                  <FaBriefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 text-[12px]" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-stone-600" htmlFor="age">Applicant Age</label>
                <div className="relative">
                  <input 
                    type="number" 
                    required 
                    min={18}
                    id="age"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    className="w-full h-11 bg-[#fcfbf9] border border-[#e7e5e4] focus:border-[#947854] outline-none rounded-xl pl-10 pr-4 text-[13px] font-medium transition-colors"
                    placeholder="e.g. 30"
                  />
                  <FaIdCard className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 text-[12px]" />
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold uppercase tracking-wider text-stone-600" htmlFor="description">Business Description</label>
              <div className="relative">
                <textarea 
                  required 
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={2}
                  className="w-full bg-[#fcfbf9] border border-[#e7e5e4] focus:border-[#947854] outline-none rounded-xl p-3.5 pl-10 text-[13px] font-medium transition-colors resize-none"
                  placeholder="Describe your market sector, distribution scale, or food service operations..."
                />
                <FaFileAlt className="absolute left-3.5 top-4 text-stone-400 text-[12px]" />
              </div>
            </div>

            <div className="pt-2">
              <button 
                type="submit" 
                className="w-full h-11 bg-[#947854] hover:bg-[#836947] text-white font-bold rounded-xl text-[12px] uppercase tracking-wider shadow-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <FaUserPlus /> Submit Registration
              </button>
            </div>

            <div className="border-t border-gray-100 pt-5 text-center text-[11px] text-gray-500">
              Already registered? <Link href="/login" className="text-[#947854] font-bold hover:underline">Sign In</Link>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
