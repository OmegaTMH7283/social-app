import { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Image } from 'react-native';

type Post = {
  id: number;
  user_id: number;
  title: string;
  body: string;
};

type Comment = {
  id: number;
  name: string;
  email: string;
  body: string;
};

export default function PostDetails({ route }: any) {
  const { post } = route.params as { post: Post };
  const [comments, setComments] = useState<Comment[]>([]);

  useEffect(() => {
    fetch(`https://gorest.co.in/public/v2/posts/${post.id}/comments`)
      .then(res => res.json())
      .then(data => setComments(data));
  }, []);

  return (
    <FlatList
      data={comments}
      keyExtractor={item => item.id.toString()}
      ListHeaderComponent={
        <View style={styles.postCard}>
          <View style={styles.userRow}>
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarText}>U</Text>
            </View>
            <Text style={styles.username}>User {post.user_id}</Text>
          </View>
          <Text style={styles.title}>{post.title}</Text>
          <Text style={styles.body}>{post.body}</Text>
          <Text style={styles.commentsHeader}>Comments</Text>
        </View>
      }
      renderItem={({ item }) => (
        <View style={styles.commentCard}>
          <View style={styles.userRow}>
            <View style={styles.avatarPlaceholder}>
         <Text style={styles.avatarText}>{item.name[0]}</Text>
            </View>
            <Text style={styles.commentName}>{item.name}</Text>
          </View>
          <Text>{item.body}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  postCard: { padding: 16, backgroundColor: '#fff', margin: 10, borderRadius: 8 },
  userRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  avatarPlaceholder: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#ccc', justifyContent: 'center', alignItems: 'center', marginRight: 10 },
    avatarText: { fontWeight: 'bold', color: '#fff' },
  username: { fontWeight: 'bold', color: '#444' },
  title: { fontWeight: 'bold', fontSize: 18, marginBottom: 8 },
  body: { color: '#333', marginBottom: 12 },
  commentsHeader: { fontWeight: 'bold', fontSize: 16, marginTop: 8 },
  commentCard: { padding: 12, margin: 10, backgroundColor: '#f5f5f5', borderRadius: 8 },
  commentName: { fontWeight: 'bold', marginBottom: 4 },
});