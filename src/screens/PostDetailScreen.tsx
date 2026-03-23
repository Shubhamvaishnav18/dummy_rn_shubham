import React, { useState } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Image, 
  KeyboardAvoidingView, 
  Platform 
} from 'react-native';

interface PostDetailProps {
  route: any;
  posts: any[];
  toggleLike: (id: string) => void;
  addComment: (id: string, text: string) => void;
}

const PostDetailScreen: React.FC<PostDetailProps> = ({ route, posts, toggleLike, addComment }) => {
  const { postId } = route.params;
  const post = posts.find(p => p.id === postId);
  const [text, setText] = useState<string>('');

  if (!post) return <View style={styles.center}><Text>Post not found</Text></View>;

  const handleComment = () => {
    if (text.trim()) {
      addComment(postId, text);
      setText('');
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={100}
    >
      {/* --- Comments List --- */}
      <FlatList
        data={post.comments}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListHeaderComponent={() => (
          <View style={styles.header}>
            {/* User Info Section */}
            <View style={styles.userSection}>
              <Image 
                source={{ uri: `https://ui-avatars.com/api/?name=${post.user}&background=random` }} 
                style={styles.avatar} 
              />
              <View>
                <Text style={styles.userText}>{post.user}</Text>
                <Text style={styles.captionText}>Original Post Content ✨</Text>
              </View>
            </View>

            {/* Like Counter Section */}
            <TouchableOpacity onPress={() => toggleLike(post.id)} style={styles.likeRow}>
              <Text style={styles.heartIcon}>{post.isLiked ? '❤️' : '🤍'}</Text>
              <Text style={styles.statsText}>{post.likes.toLocaleString()} likes</Text>
            </TouchableOpacity>
            
            <View style={styles.divider} />
          </View>
        )}
        renderItem={({ item }) => (
          <View style={styles.commentRow}>
            <Image 
              source={{ uri: `https://ui-avatars.com/api/?name=User&background=random` }} 
              style={styles.smallAvatar} 
            />
            <View style={styles.commentContent}>
              <Text style={styles.commentUser}>User_{item.id % 100}</Text>
              <Text style={styles.commentText}>{item.text}</Text>
              <Text style={styles.timeText}>2h • Reply</Text>
            </View>
            <Text style={styles.smallHeart}>🤍</Text>
          </View>
        )}
        ListEmptyComponent={() => (
          <Text style={styles.emptyText}>No comments yet. Be the first to comment!</Text>
        )}
      />
      
      {/* --- Sticky Input Area --- */}
      <View style={styles.inputArea}>
        <Image 
          source={{ uri: `https://ui-avatars.com/api/?name=Me&background=333` }} 
          style={styles.smallAvatar} 
        />
        <TextInput 
          style={styles.input} 
          placeholder={`Add a comment for ${post.user}...`} 
          placeholderTextColor="#999"
          value={text} 
          multiline
          onChangeText={setText}
        />
        <TouchableOpacity onPress={handleComment} disabled={!text.trim()}>
          <Text style={[styles.postBtn, { opacity: text.trim() ? 1 : 0.5 }]}>Post</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { padding: 15 },
  userSection: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  avatar: { width: 44, height: 44, borderRadius: 22, marginRight: 12 },
  userText: { fontFamily: 'Montserrat-Bold', fontSize: 15, color: '#262626' },
  captionText: { fontFamily: 'Montserrat-Regular', fontSize: 13, color: '#444' },
  
  likeRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 10 },
  heartIcon: { fontSize: 20, marginRight: 8 },
  statsText: { fontFamily: 'Montserrat-SemiBold', fontSize: 14, color: '#262626' },
  
  divider: { height: 0.5, backgroundColor: '#dbdbdb', marginTop: 10 },
  
  // Comment Styles
  commentRow: { flexDirection: 'row', padding: 15, alignItems: 'flex-start' },
  smallAvatar: { width: 32, height: 32, borderRadius: 16, marginRight: 12 },
  commentContent: { flex: 1 },
  commentUser: { fontFamily: 'Montserrat-Bold', fontSize: 13, color: '#262626', marginBottom: 2 },
  commentText: { fontFamily: 'Montserrat-Regular', fontSize: 13, color: '#262626', lineHeight: 18 },
  timeText: { fontFamily: 'Montserrat-Medium', fontSize: 11, color: '#8e8e8e', marginTop: 4 },
  smallHeart: { fontSize: 12, color: '#8e8e8e', marginTop: 10 },
  emptyText: { textAlign: 'center', marginTop: 50, color: '#8e8e8e', fontFamily: 'Montserrat-Medium' },

  // Input Area
  inputArea: { 
    flexDirection: 'row', 
    paddingHorizontal: 15, 
    paddingVertical: 10, 
    borderTopWidth: 0.5, 
    borderColor: '#dbdbdb', 
    alignItems: 'center',
    backgroundColor: '#fff'
  },
  input: { 
    flex: 1, 
    fontFamily: 'Montserrat-Medium', 
    fontSize: 14, 
    maxHeight: 100,
    marginHorizontal: 10,
    color: '#000'
  },
  postBtn: { color: '#0095f6', fontFamily: 'Montserrat-Bold', fontSize: 14, paddingHorizontal: 5 }
});

export default PostDetailScreen;