import { Feather } from '@expo/vector-icons'
import { useRouter, useLocalSearchParams } from 'expo-router'
import { StyleSheet, Text, TouchableOpacity, View, ScrollView } from 'react-native'

interface Lesson {
  id: string
  title: string
  subtitle?: string
  type: 'Video' | 'Attachment' | 'Quiz'
}

interface Module {
  id: string
  title: string
  duration: string
  lessons: Lesson[]
}

const modules: Module[] = [
  {
    id: '1',
    title: 'Fundamentals for financial',
    duration: '30 minutes',
    lessons: [
      {
        id: '1',
        title: 'Lesson 1 - Identifying the Need: Market Research',
        subtitle: 'Essentials',
        type: 'Video',
      },
      {
        id: '2',
        title: 'Lesson 2 - Building a Solid Business Model Canvas',
        subtitle: '',
        type: 'Video',
      },
      {
        id: '3',
        title: 'Lesson 3',
        subtitle: '',
        type: 'Attachment',
      },
      {
        id: '4',
        title: 'Lesson 4',
        subtitle: '',
        type: 'Quiz',
      },
    ],
  },
]

export default function CourseDetail() {
  const router = useRouter()
  const params = useLocalSearchParams()

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Feather name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Back</Text>
        <TouchableOpacity>
          <Feather name="bell" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Video Placeholder */}
        <View style={styles.videoContainer}>
          <View style={styles.videoPlaceholder}>
            <Feather name="play" size={60} color="#000" />
          </View>
        </View>

        {/* Course Info */}
        <View style={styles.courseInfoSection}>
          <Text style={styles.courseTitle}>Introduction of Financial Statement</Text>
          <Text style={styles.courseDescription}>
            Bergabung dengan kelar mahir menjadi frontend dev, maka kamu sudah mendapatkan fundamental menjadi seorang programmer, dan pada kelas ini kamu akan mendalami itu.
          </Text>

          <View style={styles.courseMetaContainer}>
            <View style={styles.ratingContainer}>
              <Feather name="star" size={14} color="#FFA500" />
              <Text style={styles.ratingText}>4.5 (1000)</Text>
            </View>
            
            <View style={styles.metaDivider} />
            <Text style={styles.metaText}>4 Module</Text>
            
            <View style={styles.metaDivider} />
            <Text style={styles.metaText}>Programmer</Text>
          </View>
        </View>

        {/* Modules */}
        <View style={styles.modulesSection}>
          {modules.map((module) => (
            <View key={module.id} style={styles.moduleCard}>
              <View style={styles.moduleHeader}>
                <View style={styles.moduleHeaderLeft}>
                  <Text style={styles.moduleLabel}>Module {module.id}</Text>
                  <Text style={styles.moduleTitle}>{module.title}</Text>
                  <Text style={styles.moduleDuration}>{module.duration}</Text>
                </View>
                <View style={styles.checkmarkContainer}>
                  <Feather name="check" size={20} color="#9CA3AF" />
                </View>
              </View>

              {/* Lessons */}
              <View style={styles.lessonsContainer}>
                {module.lessons.map((lesson, index) => (
                  <View 
                    key={lesson.id} 
                    style={[
                      styles.lessonItem,
                      index === module.lessons.length - 1 && styles.lessonItemLast
                    ]}
                  >
                    <View style={styles.lessonIconContainer}>
                      <View style={styles.lessonIcon} />
                    </View>
                    
                    <View style={styles.lessonInfo}>
                      <Text style={styles.lessonTitle}>{lesson.title}</Text>
                      {lesson.subtitle ? (
                        <Text style={styles.lessonSubtitle}>{lesson.subtitle}</Text>
                      ) : null}
                      <Text style={styles.lessonType}>{lesson.type}</Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Join Button */}
      <View style={styles.joinButtonContainer}>
        <TouchableOpacity style={styles.joinButton}>
          <Text style={styles.joinButtonText}>Ikuti Kelas</Text>
          <Feather name="arrow-right" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
  },
  scrollView: {
    flex: 1,
  },
  videoContainer: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#000',
  },
  courseInfoSection: {
    padding: 20,
  },
  courseTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#000',
    marginBottom: 12,
  },
  courseDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 16,
  },
  courseMetaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 13,
    color: '#6B7280',
    marginLeft: 4,
  },
  metaDivider: {
    width: 1,
    height: 12,
    backgroundColor: '#D1D5DB',
    marginHorizontal: 10,
  },
  metaText: {
    fontSize: 13,
    color: '#6B7280',
  },
  modulesSection: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  moduleCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  moduleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  moduleHeaderLeft: {
    flex: 1,
  },
  moduleLabel: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 4,
  },
  moduleTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  moduleDuration: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  checkmarkContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  lessonsContainer: {
    marginTop: 8,
  },
  lessonItem: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  lessonItemLast: {
    borderBottomWidth: 0,
  },
  lessonIconContainer: {
    marginRight: 12,
    paddingTop: 2,
  },
  lessonIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#D1D5DB',
  },
  lessonInfo: {
    flex: 1,
  },
  lessonTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 2,
  },
  lessonSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  lessonType: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  bottomSpacing: {
    height: 100,
  },
  joinButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  joinButton: {
    backgroundColor: '#1F2937',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  joinButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
})