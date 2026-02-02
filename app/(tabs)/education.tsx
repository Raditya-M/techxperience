import { Feather } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  Image,
} from 'react-native'

interface Course {
  id: string
  category: string
  title: string
  modules: number
  rating: number
  reviews: number
  type: 'Free' | 'Pro'
  image: any
}

const courses: Course[] = [
  {
    id: '1',
    category: 'Keuangan Bisnis',
    title: 'Introduction of Financial Statement',
    modules: 4,
    rating: 4.5,
    reviews: 1000,
    type: 'Free',
    image: require('@/assets/images/akademit.jpg'),
  },
  {
    id: '2',
    category: 'Investasi Usaha',
    title: 'Introduction of Venture Capital',
    modules: 4,
    rating: 4.5,
    reviews: 823,
    type: 'Pro',
    image: require('@/assets/images/akademikonli.jpg'),
  },
  {
    id: '3',
    category: 'Branding',
    title: 'Importance of Branding',
    modules: 5,
    rating: 4.5,
    reviews: 36793,
    type: 'Pro',
    image: require('@/assets/images/akademikonli.jpg'),
  },
  {
    id: '4',
    category: 'Marketing',
    title: 'How to Use Sales Promotion',
    modules: 5,
    rating: 4.5,
    reviews: 351,
    type: 'Pro',
    image: require('@/assets/images/akademikonli.jpg'),
  },
  {
    id: '5',
    category: 'Marketing',
    title: 'Introduction of Financial Statement II',
    modules: 4,
    rating: 4.5,
    reviews: 7892,
    type: 'Pro',
    image: require('@/assets/images/akademikonli.jpg'),
  },
  {
    id: '6',
    category: 'Marketing',
    title: 'Personal Finance Management',
    modules: 4,
    rating: 4.8,
    reviews: 254,
    type: 'Pro',
    image: require('@/assets/images/akademikonli.jpg'),
  },
]

export default function Akademi() {
  const router = useRouter()

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Feather name="arrow-left" size={24} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Academic</Text>

        <TouchableOpacity>
          <Feather name="bell" size={22} />
        </TouchableOpacity>
      </View>

      {/* LIST */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20 }}
      >
        {courses.map((course) => (
          <TouchableOpacity
            key={course.id}
            style={styles.card}
            activeOpacity={0.8}
            onPress={() =>
              router.push({
                pathname: '/CourseDetail',
                params: {
                  id: course.id,
                  title: course.title,
                },
              })
            }
          >
            {/* IMAGE */}
            <View style={styles.imageWrapper}>
              <Image
                source={course.image}
                style={styles.image}
                resizeMode="cover"
              />

              <View
                style={[
                  styles.badge,
                  course.type === 'Free'
                    ? styles.badgeFree
                    : styles.badgePro,
                ]}
              >
                <Text
                  style={[
                    styles.badgeText,
                    course.type === 'Free'
                      ? styles.badgeFreeText
                      : styles.badgeProText,
                  ]}
                >
                  {course.type}
                </Text>
              </View>
            </View>

            {/* INFO */}
            <View style={styles.info}>
              <Text style={styles.category}>{course.category}</Text>
              <Text style={styles.title}>{course.title}</Text>
              <Text style={styles.module}>{course.modules} Module</Text>

              <View style={styles.rating}>
                <Feather name="star" size={14} color="#F59E0B" />
                <Text style={styles.ratingText}>
                  {course.rating} ({course.reviews})
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  header: {
    paddingTop: 60,
    paddingBottom: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
  },

  card: {
    flexDirection: 'row',
    marginBottom: 20,
  },

  imageWrapper: {
    width: 120,
    height: 120,
    borderRadius: 14,
    overflow: 'hidden',
  },

  image: {
    width: '100%',
    height: '100%',
  },

  badge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },

  badgeFree: {
    backgroundColor: '#FEE2E2',
  },

  badgePro: {
    backgroundColor: '#FEF3C7',
  },

  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },

  badgeFreeText: {
    color: '#DC2626',
  },

  badgeProText: {
    color: '#92400E',
  },

  info: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
  },

  category: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 4,
  },

  title: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 22,
    marginBottom: 4,
  },

  module: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 6,
  },

  rating: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  ratingText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
})
