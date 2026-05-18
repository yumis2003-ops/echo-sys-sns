import React, { useState, useRef } from 'react';
import { useAppContext } from '../lib/AppContext';
import { Upload, Trash2 } from 'lucide-react';

export const ProfileEdit: React.FC = () => {
  const { profile, setProfile, clearPosts } = useAppContext();
  const [name, setName] = useState(profile.name);
  const [handle, setHandle] = useState(profile.handle.replace('@', ''));
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    const updatedHandle = handle.startsWith('@') ? handle : `@${handle}`;
    setProfile({
      ...profile,
      name,
      handle: updatedHandle
    });
    alert('プロフィールを保存しました。');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile({
          ...profile,
          avatarUrl: reader.result as string
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClearPosts = () => {
    if (window.confirm('本当にすべての投稿を削除しますか？')) {
      clearPosts();
    }
  };

  return (
    <div className="flex-col" style={{ gap: '48px', maxWidth: '600px', margin: '0 auto' }}>
      
      <div className="flex-col gap-2">
        <h2 className="text-h2">PROFILE SETTINGS</h2>
        <p className="text-secondary">あなたのアカウント情報を設定します。</p>
      </div>

      <div className="card flex-col gap-8">
        
        {/* Avatar Upload */}
        <div className="flex-col gap-4">
          <label className="text-small" style={{ textTransform: 'uppercase', letterSpacing: '1px' }}>
            Avatar Image
          </label>
          <div className="flex-row gap-4" style={{ alignItems: 'center' }}>
            {profile.avatarUrl ? (
              <img src={profile.avatarUrl} alt="Avatar" className="avatar-large" />
            ) : (
              <div className="avatar-large" />
            )}
            <div className="flex-col gap-4">
              <button 
                className="btn-ghost flex-row gap-2" 
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={16} />
                UPLOAD IMAGE
              </button>
              {profile.avatarUrl && (
                <button 
                  className="btn-ghost flex-row gap-2" 
                  style={{ borderColor: 'rgba(239, 68, 68, 0.5)', color: 'rgb(252, 165, 165)' }}
                  onClick={() => setProfile({ ...profile, avatarUrl: null })}
                >
                  <Trash2 size={16} />
                  REMOVE
                </button>
              )}
              <input 
                type="file" 
                className="hidden" 
                ref={fileInputRef} 
                accept="image/*" 
                onChange={handleImageUpload} 
              />
            </div>
          </div>
        </div>

        {/* Name Input */}
        <div className="flex-col gap-2">
          <label className="text-small" style={{ textTransform: 'uppercase', letterSpacing: '1px' }}>
            Display Name
          </label>
          <input 
            type="text" 
            className="input-field" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
          />
        </div>

        {/* Handle Input */}
        <div className="flex-col gap-2">
          <label className="text-small" style={{ textTransform: 'uppercase', letterSpacing: '1px' }}>
            User Handle
          </label>
          <div className="flex-row" style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: '12px', color: 'var(--text-disabled)', top: '50%', transform: 'translateY(-50%)' }}>@</span>
            <input 
              type="text" 
              className="input-field" 
              style={{ paddingLeft: '32px' }}
              value={handle}
              onChange={(e) => setHandle(e.target.value.replace('@', ''))}
              placeholder="handle"
            />
          </div>
        </div>

        <div className="mt-8 flex-row gap-4" style={{ justifyContent: 'space-between' }}>
          <button className="btn-ghost flex-row gap-2" onClick={handleClearPosts} style={{ borderColor: 'rgba(239, 68, 68, 0.5)', color: 'rgb(252, 165, 165)' }}>
            <Trash2 size={16} />
            DELETE ALL POSTS
          </button>
          <button className="btn-primary" onClick={handleSave}>
            SAVE CHANGES
          </button>
        </div>

      </div>
    </div>
  );
};
