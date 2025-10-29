import React from 'react';
import { UserProfile } from '../types';
import { BriefcaseIcon, MailIcon, PhoneIcon, LocationMarkerIcon, CameraIcon } from './Icon';

interface ProfileCardProps {
  user: UserProfile;
  onAvatarClick: () => void;
}

const InfoRow: React.FC<{ icon: React.ReactNode; text: string }> = ({ icon, text }) => (
  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
    {icon}
    <span className="ml-3">{text}</span>
  </div>
);

export const ProfileCard: React.FC<ProfileCardProps> = ({ user, onAvatarClick }) => {
  return (
    <div className="w-full max-w-sm mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden transform hover:scale-105 transition-transform duration-300 ease-in-out">
      <div className="h-24 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
      
      <div className="relative px-6 pb-8">
        <div className="absolute -top-16 left-1/2 -translate-x-1/2">
          <button
            onClick={onAvatarClick}
            className="relative group w-32 h-32 rounded-full focus:outline-none focus:ring-4 focus:ring-offset-4 focus:ring-offset-white dark:focus:ring-offset-gray-800 focus:ring-indigo-500"
            aria-label="Change profile picture"
          >
            <img 
              src={user.avatarUrl} 
              alt={user.name} 
              className="w-32 h-32 rounded-full border-8 border-white dark:border-gray-800 shadow-lg object-cover" 
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 rounded-full flex items-center justify-center transition-opacity duration-300">
              <CameraIcon className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </button>
        </div>
        
        <div className="pt-20 text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{user.name}</h1>
          <p className="text-md font-medium text-indigo-500 dark:text-indigo-400">{user.title}</p>
        </div>

        <div className="mt-8 border-t border-gray-200 dark:border-gray-700 pt-6">
          <h2 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4">Contact Information</h2>
          <div className="space-y-4">
            <InfoRow icon={<BriefcaseIcon />} text={user.department} />
            <InfoRow icon={<MailIcon />} text={user.email} />
            <InfoRow icon={<PhoneIcon />} text={user.phone} />
            <InfoRow icon={<LocationMarkerIcon />} text={user.location} />
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center">
            <img src={user.qrCodeUrl} alt="QR Code" className="w-28 h-28 rounded-lg" />
            <p className="mt-2 text-xs text-gray-400 dark:text-gray-500">ID: {user.id}</p>
        </div>
      </div>

      <div className="bg-gray-50 dark:bg-gray-700/50 px-6 py-3 text-center">
        <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">{user.companyName}</p>
      </div>
    </div>
  );
};
