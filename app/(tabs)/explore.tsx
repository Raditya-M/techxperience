import React, { useState } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import {
  Bookmark,
  Heart,
  MessageCircle,
  Search,
  Send,
} from 'lucide-react-native'

export default function Explore() {
  const [liked, setLiked] = useState(false)
  const [likes, setLikes] = useState(0)

  const handleLike = () => {
    setLiked(!liked)
    setLikes(prev => (liked ? prev - 1 : prev + 1))
  }

  return (
    <ImageBackground
      source={require('@/assets/images/apelvertikal.jpg')}
      style={styles.bg}
    >
      <SafeAreaView style={styles.container}>
        {/* TOP */}
        <View style={styles.topBar}>
          <Text style={styles.topTitle}>For Your Page</Text>
          <Search color="#fff" size={20} />
        </View>

        {/* RIGHT ACTIONS */}
        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionItem} onPress={handleLike}>
            <Heart
              size={32}
              color={liked ? '#ef4444' : '#fff'}
              fill={liked ? '#ef4444' : 'none'}
            />
            <Text style={styles.actionText}>
              {likes.toLocaleString()}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem}>
            <MessageCircle size={32} color="#fff" />
            <Text style={styles.actionText}>32</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem}>
            <Send size={32} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem}>
            <Bookmark size={32} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* BOTTOM INFO */}
        <View style={styles.bottomInfo}>
          <Text style={styles.creator}>Ikuti Pembuat Konten</Text>
          <Text style={styles.caption}>🍎 Apel Enak</Text>
        </View>
      </SafeAreaView>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
  },

  container: {
    flex: 1,
    justifyContent: 'space-between',
  },

  topBar: {
    margin: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.35)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  topTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  actions: {
    position: 'absolute',
    right: 16,
    bottom: 120,
    alignItems: 'center',
    gap: 24,
  },

  actionItem: {
    alignItems: 'center',
  },

  actionText: {
    color: '#fff',
    fontSize: 12,
    marginTop: 4,
  },

  bottomInfo: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },

  creator: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },

  caption: {
    color: '#fff',
    fontSize: 14,
  },
})
