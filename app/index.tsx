import { useEffect, useState } from 'react';
import { View, Text, TextInput, FlatList } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { fetchPosts } from './services/api';
import PostCard from './components/PostCard';

type Post = {
  id: number;
  title: string;
  body: string;
};

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [filtered, setFiltered] = useState<Post[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchPosts();
        const savedSearch = await AsyncStorage.getItem('searchText');

        setPosts(data);

        if (savedSearch) {
          setSearch(savedSearch);
          setFiltered(
            data.filter((p: Post) =>
              p.title.toLowerCase().includes(savedSearch.toLowerCase())
            )
          );
        } else {
          setFiltered(data);
        }
      } catch (err) {
        setError('Unable to fetch posts. Check your network connection.');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleSearch = async (text: string) => {
    setSearch(text);
    await AsyncStorage.setItem('searchText', text);

    if (!text.trim()) {
      setFiltered(posts);
    } else {
      setFiltered(
        posts.filter(post =>
          post.title.toLowerCase().includes(text.toLowerCase())
        )
      );
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#f2f2f2' }}>

      <View style={{
        backgroundColor: '#41405aff',
        paddingVertical: 12,
        alignItems: 'center'
      }}>
        <Text style={{ color: '#fff', fontSize: 22, fontWeight: 'bold' }}>
          Post Explorer
        </Text>
      </View>

      <TextInput
        placeholder="Search posts..."
        placeholderTextColor="#6b7280"
        value={search}
        onChangeText={handleSearch}
        style={{
          margin: 14,
          padding: 14,
          backgroundColor: '#fff',
          borderRadius: 12,
          fontSize: 16,
          borderColor: '#ddd',
          borderWidth: 1,
        }}
      />

      {loading && (
        <Text style={{ textAlign: 'center', marginTop: 20 }}>
          Loading...
        </Text>
      )}

      {!loading && error !== '' && (
        <Text style={{ textAlign: 'center', color: 'red', marginTop: 20 }}>
          {error}
        </Text>
      )}

      {!loading && !error && filtered.length === 0 && (
        <Text style={{ textAlign: 'center', marginTop: 20 }}>
          No posts found
        </Text>
      )}

      {!loading && !error && (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <PostCard title={item.title} body={item.body} />
          )}
        />
      )}
    </View>
  );
}
