import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import PagerView from 'react-native-pager-view';
import Video from 'react-native-video';

const { width } = Dimensions.get('window');

interface PostItemProps {
  item: any;
  onLike: (id: string) => void;
  onPostPress: (id: string) => void;
}

const PostItem: React.FC<PostItemProps> = ({ item, onLike, onPostPress }) => {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <View style={styles.card}>
      {/* --- Header --- */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <Image source={{ uri: `https://ui-avatars.com/api/?name=${item.user}&background=random` }} style={styles.avatar} />
          <Text style={styles.username}>{item.user}</Text>
        </View>
        <Text style={{ fontSize: 16 }}>•••</Text>
      </View>

      {/* --- Media Content --- */}
      <View style={styles.mediaContainer}>
        {item.type === 'video' ? (
          // Video ke liye Touchable active rakha hai detail screen par jaane ke liye
          <TouchableOpacity onPress={() => onPostPress(item.id)} activeOpacity={0.9}>
            <Video source={{ uri: item.content[0] }} style={styles.media} resizeMode="cover" repeat muted paused={false} />
          </TouchableOpacity>
        ) : item.content.length > 1 ? (
          /* CRITICAL FIX: PagerView ko Touchable se BAHAR rakha hai. 
             Click detect karne ke liye hum har 'Page' ke andar Touchable add karenge.
          */
          <View style={styles.media}>
            <PagerView 
              style={styles.pager} 
              initialPage={0} 
              onPageSelected={(e) => setCurrentPage(e.nativeEvent.position + 1)}
            >
              {item.content.map((url: string, i: number) => (
                <View key={i} style={styles.page}>
                  <TouchableOpacity 
                    activeOpacity={1} 
                    onPress={() => onPostPress(item.id)}
                    style={styles.media}
                  >
                    <Image source={{ uri: url }} style={styles.media} />
                  </TouchableOpacity>
                </View>
              ))}
            </PagerView>
            <View style={styles.pageIndicator}>
              <Text style={styles.indicatorText}>{currentPage}/{item.content.length}</Text>
            </View>
          </View>
        ) : (
          <TouchableOpacity onPress={() => onPostPress(item.id)} activeOpacity={0.9}>
            <Image source={{ uri: item.content[0] }} style={styles.media} />
          </TouchableOpacity>
        )}
      </View>

      {/* --- Footer --- */}
      <View style={styles.footer}>
        <View style={styles.actionRow}>
          <View style={{ flexDirection: 'row' }}>
            <TouchableOpacity onPress={() => onLike(item.id)}>
              <Text style={styles.icon}>{item.isLiked ? '❤️' : '🤍'}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onPostPress(item.id)}>
              <Text style={styles.icon}>💬</Text>
            </TouchableOpacity>
            <Text style={styles.icon}>✈️</Text>
          </View>
          <Text style={styles.icon}>🔖</Text>
        </View>
        <Text style={styles.likesText}>{item.likes} likes</Text>
        <Text style={styles.captionText}>
          <Text style={{fontFamily:'Montserrat-Bold'}}>{item.user}</Text> Exploring the beauty of nature! 🏔️✨
        </Text>
        <TouchableOpacity onPress={() => onPostPress(item.id)}>
          <Text style={styles.commentCount}>View all {item.comments.length} comments</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { marginBottom: 10, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 10 },
  userInfo: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 32, height: 32, borderRadius: 16, marginRight: 10 },
  username: { fontFamily: 'Montserrat-Bold', fontSize: 13 },
  mediaContainer: { width: width, height: width },
  media: { width: width, height: width },
  pager: { flex: 1 },
  page: { flex: 1 },
  pageIndicator: { 
    position: 'absolute', 
    top: 15, 
    right: 15, 
    backgroundColor: 'rgba(0,0,0,0.7)', 
    paddingHorizontal: 8, 
    paddingVertical: 4, 
    borderRadius: 12,
    zIndex: 10 // Indicator hamesha upar rahe
  },
  indicatorText: { color: '#fff', fontSize: 10, fontFamily: 'Montserrat-Medium' },
  footer: { padding: 12 },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  icon: { fontSize: 22, marginRight: 15 },
  likesText: { fontFamily: 'Montserrat-Bold', fontSize: 14, marginBottom: 4 },
  captionText: { fontFamily: 'Montserrat-Regular', fontSize: 13, lineHeight: 18 },
  commentCount: { fontFamily: 'Montserrat-Medium', fontSize: 13, color: '#8e8e8e', marginTop: 4 }
});

export default PostItem;