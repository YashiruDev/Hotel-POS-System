import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SunIcon, MoonIcon, SaveIcon, CheckIcon } from 'lucide-react';
import { HotelSettings } from '../types';
interface SettingsProps {
  settings: HotelSettings;
  isDark: boolean;
  onToggleTheme: () => void;
  onUpdateSettings: (settings: HotelSettings) => void;
}
export function Settings({
  settings,
  isDark,
  onToggleTheme,
  onUpdateSettings
}: SettingsProps) {
  const [formData, setFormData] = useState(settings);
  const [saved, setSaved] = useState(false);
  const handleSave = () => {
    onUpdateSettings(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 10
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      className="p-6 space-y-6 max-w-2xl">

      <h1
        className="text-2xl font-bold"
        style={{
          color: isDark ? '#f8fafc' : '#0f172a'
        }}>

        Settings
      </h1>

      {/* Appearance */}
      <div className="glass-card rounded-2xl p-6">
        <h2
          className="text-lg font-semibold mb-4"
          style={{
            color: isDark ? '#f8fafc' : '#0f172a'
          }}>

          Appearance
        </h2>

        <div className="flex items-center justify-between">
          <div>
            <p
              style={{
                color: isDark ? '#f8fafc' : '#0f172a'
              }}>

              Theme
            </p>
            <p
              className="text-sm"
              style={{
                color: isDark ? '#64748b' : '#94a3b8'
              }}>

              Choose between light and dark mode
            </p>
          </div>

          <div className="flex items-center gap-3">
            <motion.button
              whileTap={{
                scale: 0.95
              }}
              onClick={onToggleTheme}
              className={`p-3 rounded-xl transition-colors ${!isDark ? 'bg-amber-500 text-white' : ''}`}
              style={{
                background: !isDark ?
                undefined :
                isDark ?
                '#1e293b' :
                '#f1f5f9',
                color: !isDark ? undefined : isDark ? '#94a3b8' : '#64748b'
              }}>

              <SunIcon className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileTap={{
                scale: 0.95
              }}
              onClick={onToggleTheme}
              className={`p-3 rounded-xl transition-colors ${isDark ? 'bg-amber-500 text-white' : ''}`}
              style={{
                background: isDark ? undefined : isDark ? '#1e293b' : '#f1f5f9',
                color: isDark ? undefined : isDark ? '#94a3b8' : '#64748b'
              }}>

              <MoonIcon className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Hotel Info */}
      <div className="glass-card rounded-2xl p-6">
        <h2
          className="text-lg font-semibold mb-4"
          style={{
            color: isDark ? '#f8fafc' : '#0f172a'
          }}>

          Hotel Information
        </h2>

        <div className="space-y-4">
          <div>
            <label
              className="block text-sm font-medium mb-2"
              style={{
                color: isDark ? '#f8fafc' : '#0f172a'
              }}>

              Hotel Name
            </label>
            <input
              type="text"
              value={formData.hotelName}
              onChange={(e) =>
              setFormData({
                ...formData,
                hotelName: e.target.value
              })
              }
              className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              style={{
                background: isDark ? '#1e293b' : '#f1f5f9',
                color: isDark ? '#f8fafc' : '#0f172a',
                border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`
              }} />

          </div>

          <div>
            <label
              className="block text-sm font-medium mb-2"
              style={{
                color: isDark ? '#f8fafc' : '#0f172a'
              }}>

              Tagline
            </label>
            <input
              type="text"
              value={formData.tagline}
              onChange={(e) =>
              setFormData({
                ...formData,
                tagline: e.target.value
              })
              }
              className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              style={{
                background: isDark ? '#1e293b' : '#f1f5f9',
                color: isDark ? '#f8fafc' : '#0f172a',
                border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`
              }} />

          </div>
        </div>
      </div>

      {/* Tax & Charges */}
      <div className="glass-card rounded-2xl p-6">
        <h2
          className="text-lg font-semibold mb-4"
          style={{
            color: isDark ? '#f8fafc' : '#0f172a'
          }}>

          Tax & Charges
        </h2>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label
              className="block text-sm font-medium mb-2"
              style={{
                color: isDark ? '#f8fafc' : '#0f172a'
              }}>

              Tax Rate (%)
            </label>
            <input
              type="number"
              step="0.1"
              value={formData.taxRate}
              onChange={(e) =>
              setFormData({
                ...formData,
                taxRate: parseFloat(e.target.value) || 0
              })
              }
              className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              style={{
                background: isDark ? '#1e293b' : '#f1f5f9',
                color: isDark ? '#f8fafc' : '#0f172a',
                border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`
              }} />

          </div>

          <div>
            <label
              className="block text-sm font-medium mb-2"
              style={{
                color: isDark ? '#f8fafc' : '#0f172a'
              }}>

              Service Charge (%)
            </label>
            <input
              type="number"
              step="0.1"
              value={formData.serviceChargeRate}
              onChange={(e) =>
              setFormData({
                ...formData,
                serviceChargeRate: parseFloat(e.target.value) || 0
              })
              }
              className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              style={{
                background: isDark ? '#1e293b' : '#f1f5f9',
                color: isDark ? '#f8fafc' : '#0f172a',
                border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`
              }} />

          </div>
        </div>
      </div>

      {/* Save Button */}
      <motion.button
        whileTap={{
          scale: 0.97
        }}
        onClick={handleSave}
        className={`px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all ${saved ? 'bg-emerald-500 text-white' : 'bg-gradient-to-r from-amber-500 to-amber-600 text-white'}`}>

        {saved ?
        <>
            <CheckIcon className="w-5 h-5" />
            Saved!
          </> :

        <>
            <SaveIcon className="w-5 h-5" />
            Save Changes
          </>
        }
      </motion.button>
    </motion.div>);

}