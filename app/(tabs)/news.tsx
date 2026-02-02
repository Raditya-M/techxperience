import { useState } from 'react'
import { Feather } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'

export default function News() {
  const router = useRouter()

  const categories = [
    'News',
    'Entertaiment',
    'Sports',
    'Politics',
    'Fashion',
    'Economics',
  ]

  const topNews = [
    {
      image: require('@/assets/images/arsenallol.png'),
      title: 'Arsenal meriamnya diganti',
      source: 'Reporter Mas',
      views: '2,9k',
    },
    {
      image: require('@/assets/images/ryzen.png'),
      title: 'Ryzen comeback, join AE',
      source: 'Reporter Mas',
      views: '2,9k',
    },
  ]

  const [trendingNews, setTrendingNews] = useState([
    {
      id: 1,
      image: require('@/assets/images/kingmu.png'),
      category: 'Sports',
      title: 'Matahari turunin aja, biar king MU yang bersinar',
      date: '18 Januari 2025',
      likes: 29000,
      liked: false,
    },
    {
      id: 2,
      image: require('@/assets/images/dorgu.png'),
      category: 'Sports',
      title: 'Hal paling memalukan di dunia di bobol Christiano Dorgu',
      date: '26 Januari 2025',
      likes: 29000,
      liked: false,
    },
    {
      id: 3,
      image: require('@/assets/images/waktunyamu.png'),
      category: 'Sports',
      title: 'Sudah waktunya king MU tampil',
      date: '26 Januari 2025',
      likes: 29000,
      liked: false,
    },
  ])

  const handleLike = (id: number) => {
    setTrendingNews(prev =>
      prev.map(item =>
        item.id === id
          ? {
              ...item,
              liked: !item.liked,
              likes: item.liked ? item.likes - 1 : item.likes + 1,
            }
          : item
      )
    )
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Feather name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>News</Text>
        <TouchableOpacity>
          <Feather name="settings" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Search */}
        <View style={styles.searchContainer}>
          <Feather
            name="search"
            size={18}
            color="#94a3b8"
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor="#94a3b8"
          />
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesContainer}
          contentContainerStyle={styles.categoriesContent}
        >
          {categories.map((category, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.categoryButton,
                index === 0 && styles.categoryButtonActive,
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  index === 0 && styles.categoryTextActive,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Top News */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.topNewsContainer}
          contentContainerStyle={styles.topNewsContent}
        >
          {topNews.map((news, index) => (
            <View key={index} style={styles.topNewsCard}>
              <Image source={news.image} style={styles.topNewsImage} />
              <View style={styles.topNewsInfo}>
                <Text style={styles.topNewsTitle} numberOfLines={2}>
                  {news.title}
                </Text>
                <View style={styles.topNewsFooter}>
                  <View style={styles.topNewsSource}>
                    <Feather name="user" size={14} color="#64748b" />
                    <Text style={styles.topNewsSourceText}>
                      {news.source}
                    </Text>
                  </View>
                  <View style={styles.topNewsViews}>
                    <Feather name="bookmark" size={14} color="#64748b" />
                    <Text style={styles.topNewsViewsText}>
                      {news.views}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Trending */}
        <View style={styles.trendingSection}>
          <Text style={styles.trendingTitle}>Trending News.</Text>

          {trendingNews.map(news => (
            <View key={news.id} style={styles.trendingCard}>
              <Image source={news.image} style={styles.trendingImage} />
              <View style={styles.trendingInfo}>
                <Text style={styles.trendingCategory}>{news.category}</Text>
                <Text style={styles.trendingNewsTitle} numberOfLines={2}>
                  {news.title}
                </Text>
                <View style={styles.trendingFooter}>
                  <Text style={styles.trendingDate}>{news.date}</Text>

                  <TouchableOpacity
                    style={styles.trendingLikes}
                    onPress={() => handleLike(news.id)}
                  >
                    <Feather
                      name="heart"
                      size={16}
                      color={news.liked ? '#ef4444' : '#94a3b8'}
                    />
                    <Text style={styles.trendingLikesText}>
                      {news.likes.toLocaleString()}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
  },

  headerTitle: { fontSize: 20, fontWeight: '700', color: '#000' },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#f8fafc',
    borderRadius: 12,
  },

  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, fontSize: 15, color: '#000' },

  categoriesContainer: { marginBottom: 20 },
  categoriesContent: { paddingHorizontal: 20 },

  categoryButton: { paddingHorizontal: 16, paddingVertical: 8, marginRight: 12 },
  categoryButtonActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#000',
  },

  categoryText: { fontSize: 14, color: '#94a3b8', fontWeight: '500' },
  categoryTextActive: { color: '#000', fontWeight: '600' },

  topNewsContainer: { marginBottom: 24 },
  topNewsContent: { paddingHorizontal: 20 },

  topNewsCard: { width: 200, marginRight: 16 },
  topNewsImage: {
    width: 200,
    height: 120,
    borderRadius: 12,
    backgroundColor: '#f1f5f9',
  },

  topNewsInfo: { marginTop: 8 },
  topNewsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },

  topNewsFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  topNewsSource: { flexDirection: 'row', alignItems: 'center' },
  topNewsSourceText: { fontSize: 12, color: '#64748b', marginLeft: 4 },

  topNewsViews: { flexDirection: 'row', alignItems: 'center' },
  topNewsViewsText: { fontSize: 12, color: '#64748b', marginLeft: 4 },

  trendingSection: { paddingHorizontal: 20 },
  trendingTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
    marginBottom: 16,
  },

  trendingCard: {
    flexDirection: 'row',
    marginBottom: 16,
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    overflow: 'hidden',
  },

  trendingImage: {
    width: 120,
    height: 120,
    backgroundColor: '#f1f5f9',
  },

  trendingInfo: { flex: 1, padding: 12, justifyContent: 'space-between' },

  trendingCategory: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 4,
  },

  trendingNewsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },

  trendingFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  trendingDate: { fontSize: 11, color: '#94a3b8' },

  trendingLikes: { flexDirection: 'row', alignItems: 'center' },
  trendingLikesText: {
    fontSize: 12,
    color: '#64748b',
    marginLeft: 4,
  },
})
