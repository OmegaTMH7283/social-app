import { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image } from 'react-native';

type Post = {
  id: number;
  user_id: number;
  title: string;
  body: string;
};

export default function HomeScreen({ navigation }: any) {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    fetch('https://gorest.co.in/public/v2/posts')
      .then(res => res.json())
      .then(data => setPosts(data));
  }, []);

  return (
    <FlatList
      data={posts}
      keyExtractor={item => item.id.toString()}
      renderItem={({ item }) => (
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('PostDetails', { post: item })}>
          <View style={styles.userRow}>
            <View style={styles.avatarPlaceholder}>
             <Text style={styles.avatarText}>U</Text>
                </View>
            <Text style={styles.username}>User {item.user_id}</Text>
          </View>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.body} numberOfLines={2}>{item.body}</Text>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, margin: 10, backgroundColor: '#fff', borderRadius: 8, elevation: 2 },
  userRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  avatarPlaceholder: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#ccc', justifyContent: 'center', alignItems: 'center', marginRight: 10 },
avatarText: { fontWeight: 'bold', color: '#fff' },
  username: { fontWeight: 'bold', color: '#444' },
  title: { fontWeight: 'bold', fontSize: 16, marginBottom: 6 },
  body: { color: '#555' },
});