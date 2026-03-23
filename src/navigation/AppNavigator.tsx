import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/HomeScreen';
import PostDetailScreen from '../screens/PostDetailScreen';

// Define the shape of our data
interface Post {
  id: string;
  user: string;
  type: string;
  content: string[];
  likes: number;
  isLiked: boolean;
  comments: { id: number; text: string }[];
}

// Define the Props for Navigator
interface NavigatorProps {
  posts: Post[];
  toggleLike: (id: string) => void;
  addComment: (id: string, text: string) => void;
}

const Stack = createStackNavigator();

const AppNavigator: React.FC<NavigatorProps> = ({ posts, toggleLike, addComment }) => {
  return (
    <Stack.Navigator 
      screenOptions={{ 
        headerTitleStyle: { fontFamily: 'Montserrat-Bold', fontSize: 18 },
        headerTintColor: '#000'
      }}
    >
      <Stack.Screen name="Instagram">
        {(props) => <HomeScreen {...props} posts={posts} toggleLike={toggleLike} />}
      </Stack.Screen>
      <Stack.Screen name="Post Details">
        {(props) => <PostDetailScreen {...props} posts={posts} toggleLike={toggleLike} addComment={addComment} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
};

export default AppNavigator;