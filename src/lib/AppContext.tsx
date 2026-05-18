import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export interface Comment {
  id: string;
  author: string;
  content: string;
  createdAt: number;
}

export interface Post {
  id: string;
  content: string;
  createdAt: number;
  likes: number;
  reposts: number;
  comments: Comment[];
}

export interface UserProfile {
  name: string;
  handle: string;
  avatarUrl: string | null;
}

interface AppContextType {
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
  posts: Post[];
  addPost: (content: string, mockResponses: {likes: number, reposts: number, comments: Comment[]}) => void;
  clearPosts: () => void;
}

const defaultProfile: UserProfile = {
  name: 'Anonymous',
  handle: '@anonymous',
  avatarUrl: null
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [profile, setProfileState] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('xai_sns_profile');
    return saved ? JSON.parse(saved) : defaultProfile;
  });

  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('xai_sns_posts');
    return saved ? JSON.parse(saved) : [];
  });

  const setProfile = (newProfile: UserProfile) => {
    setProfileState(newProfile);
    localStorage.setItem('xai_sns_profile', JSON.stringify(newProfile));
  };

  const addPost = (content: string, mock: {likes: number, reposts: number, comments: Comment[]}) => {
    const newPost: Post = {
      id: crypto.randomUUID(),
      content,
      createdAt: Date.now(),
      likes: mock.likes,
      reposts: mock.reposts,
      comments: mock.comments
    };
    const updatedPosts = [newPost, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem('xai_sns_posts', JSON.stringify(updatedPosts));
  };

  const clearPosts = () => {
    setPosts([]);
    localStorage.removeItem('xai_sns_posts');
  };

  return (
    <AppContext.Provider value={{ profile, setProfile, posts, addPost, clearPosts }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
