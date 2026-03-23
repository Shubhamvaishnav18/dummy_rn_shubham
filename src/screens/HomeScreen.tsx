import React from 'react';
import { FlatList, StyleSheet, View, SafeAreaView } from 'react-native';
import PostItem from '../components/PostItem';

interface HomeScreenProps {
  navigation: any;
  posts: any[];
  toggleLike: (id: string) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation, posts, toggleLike }) => {
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <PostItem 
            item={item} 
            onLike={toggleLike} 
            onPostPress={(id) => navigation.navigate('Post Details', { postId: id })}
          />
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' }
});

export default HomeScreen;