import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';

interface Post {
  id: string;
  user: string;
  type: string;
  content: string[];
  likes: number;
  isLiked: boolean;
  comments: { id: number; text: string }[];
}

const INITIAL_DATA: Post[] = [
  { id: '1', user: 'Maxx_Travels', type: 'multiple', content: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e', 'https://images.unsplash.com/photo-1519046904884-53103b34b206'], likes: 1520, isLiked: false, comments: [{ id: 1, text: 'Blue water!' }] },
  { id: '2', user: 'Mountain_Explorer', type: 'multiple', content: ['https://images.unsplash.com/photo-1464822759023-fed622ff2c3b', 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606'], likes: 890, isLiked: true, comments: [] },
  { id: '3', user: 'Robb_Vlogs', type: 'video', content: ['https://www.w3schools.com/html/mov_bbb.mp4'], likes: 450, isLiked: false, comments: [] },
  { id: '4', user: 'Island_Hopper', type: 'multiple', content: ['https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5', 'https://images.unsplash.com/photo-1506929647638-498fe3952c03'], likes: 2300, isLiked: false, comments: [] },
  { id: '5', user: 'Wilderness_Guy', type: 'image', content: ['https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1'], likes: 110, isLiked: false, comments: [] }
];

export default function App() {
  const [posts, setPosts] = useState<Post[]>(INITIAL_DATA);

  const toggleLike = (postId: string) => {
    setPosts(prev => prev.map(p => p.id === postId ? { ...p, isLiked: !p.isLiked, likes: p.isLiked ? p.likes - 1 : p.likes + 1 } : p));
  };

  const addComment = (postId: string, text: string) => {
    setPosts(prev => prev.map(p => p.id === postId ? { ...p, comments: [...p.comments, { id: Date.now(), text }] } : p));
  };

  return (
    <NavigationContainer>
      <AppNavigator posts={posts} toggleLike={toggleLike} addComment={addComment} />
    </NavigationContainer>
  );
}