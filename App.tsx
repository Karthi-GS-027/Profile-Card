import React, { useState, useRef } from 'react';
import { ProfileCard } from './components/ProfileCard';
import { UserProfile } from './types';

const App: React.FC = () => {

  const initialUser: UserProfile = {
    id: 'GEM-2024-8432',
    name: 'Alex Doe',
    title: 'Senior Frontend Engineer',
    // The avatar now points to your local image.
    // Make sure you have a file named 'my-photo.png' inside the 'components/img' folder.
    avatarUrl: './components/img/my-photo.png',
    department: 'Digital Innovation',
    email: 'alex.doe@geminicorp.dev',
    phone: '+1 (555) 123-4567',
    location: 'New York, NY',
    qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent('geminicorp.dev/users/alex-doe')}`,
    companyName: 'Gemini Corp'
  };

  const [user, setUser] = useState<UserProfile>(initialUser);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const newAvatarUrl = URL.createObjectURL(file);
      setUser(prevUser => {
        // Revoke the old object URL if it exists to prevent memory leaks
        if (prevUser.avatarUrl.startsWith('blob:')) {
          URL.revokeObjectURL(prevUser.avatarUrl);
        }
        return {
          ...prevUser,
          avatarUrl: newAvatarUrl,
        };
      });
    }
  };


  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-gray-100 dark:bg-gray-900">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleImageChange}
        accept="image/*"
        style={{ display: 'none' }}
        aria-hidden="true"
      />
      <main className="container mx-auto">
        <ProfileCard user={user} onAvatarClick={handleAvatarClick} />
      </main>
    </div>
  );
};

export default App;
