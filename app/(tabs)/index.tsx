import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'
import React from 'react'
import {
    Image,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function TechXperienceHome() {
  const menuItems = [
    { icon: 'book-outline', label: 'Modul Akademi' },
    { icon: 'people-outline', label: 'Community' },
    { icon: 'calendar-outline', label: 'Event Hackton' },
    { icon: 'chatbubbles-outline', label: 'Chat CS' },
  ]

  const courses = [
    { title: 'Dasar Belajar Design', subtitle: 'Belajar design dari dasar' },
    { title: 'Dasar Belajar MySql', subtitle: 'Belajar database dasar dulu' },
    { title: 'Dasar Belajar Jaringan', subtitle: 'Belajar jaringan bersama Pak Elan' },
    { title: 'Mahir menjadi frontend', subtitle: 'Mau jadi FE belajar disini dulu' },
  ]

  const categories = ['Hackaton', 'Design web', 'Workshop', 'Live Event']

  const programs = [
    'Techxperience Career',
    'Pengembangan Usaha',
    'Beasiswa Kuliah',
    'Techxperience Roadmap',
  ]

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require('@/assets/images/techex.png')}
          style={styles.logo}
          resizeMode="contain" />
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="notifications-outline" size={24} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="search-outline" size={24} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton} onPress={() => router.push('/profil')}>
            <Ionicons name="person-circle-outline" size={24} color="#000" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Hero Banner */}
        <View style={{ justifyContent: 'center', alignItems: 'center', marginBottom: 20 }}>
          <Image source={require('@/assets/images/stroberi.jpg')} style={{ width: 370, height: 195, borderRadius: 12 }} />
        </View>

        {/* Menu Grid */}
        <View style={styles.menuGrid}>
          {menuItems.map((item, index) => (
            <TouchableOpacity key={index} style={styles.menuItem} activeOpacity={0.7}>
              <View style={styles.menuIconContainer}>
                <Ionicons name={item.icon as any} size={20} color="#333" />
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Courses Section */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleContainer}>
            <Text style={styles.sectionTitle}>📖 Mau belajar apa ni</Text>
          </View>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>Lihat Semua</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.coursesGrid}>
          {courses.map((course, index) => (
            <View key={index} style={styles.courseCard}>
              <View style={styles.courseImage}>
                <Image
                  source={require('@/assets/images/dkv.jpg')}
                  style={styles.courseImageStyle}
                  resizeMode="cover" />
              </View>
              <View style={styles.courseInfo}>
                <Text style={styles.courseTitle}>{course.title}</Text>
                <Text style={styles.courseSubtitle}>{course.subtitle}</Text>
                <TouchableOpacity style={styles.startButton}>
                  <Text style={styles.startButtonText}>Mulai Belajar</Text>
                  <Ionicons name="chevron-forward" size={16} color="#333" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Events Section */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleContainer}>
            <Ionicons name="calendar" size={24} color="#333" />
            <Text style={styles.sectionTitle}>Ikuti Event Terdekat</Text>
          </View>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>Lihat Semua</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
          contentContainerStyle={styles.categoryContent}
        >
          {categories.map((cat, index) => (
            <TouchableOpacity key={index} style={styles.categoryButton}>
              <Text style={styles.categoryButtonText}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.eventGrid}>
          <View style={styles.eventCard}>
            <Image
              source={require('@/assets/images/dkv.jpg')}
              style={styles.eventImage}
              resizeMode="cover" />
          </View>
          <View style={styles.eventCard}>
            <Image
              source={require('@/assets/images/dkv.jpg')}
              style={styles.eventImage}
              resizeMode="cover" />
          </View>
        </View>

        {/* Program Section */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleContainer}>
            <Ionicons name="newspaper" size={24} color="#333" />
            <Text style={styles.sectionTitle}>Program Techxperience</Text>
          </View>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>Lihat Semua</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.programScroll}
          contentContainerStyle={styles.programContent}
        >
          {programs.map((program, index) => (
            <View key={index} style={styles.programCard}>
              <View style={styles.programIconContainer}>
                <Image
                  source={require('@/assets/images/dkv.jpg')}
                  style={styles.programIcon}
                  resizeMode="cover" />
              </View>
              <Text style={styles.programTitle}>{program}</Text>
            </View>
          ))}
        </ScrollView>

        <View style={{ height: 80 }} />
      </ScrollView>

      {/* Bottom Navigation */}
      
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  logo: {
    width: 150,
    height: 35,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    padding: 4,
  },
  scrollView: {
    flex: 1,
  },
  heroBanner: {
    margin: 20,
    borderRadius: 24,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  heroContent: {
    backgroundColor: '#1E3A8A',
    paddingVertical: 50,
    paddingHorizontal: 20,
    position: 'relative',
    overflow: 'hidden',
  },
  circle: {
    position: 'absolute',
    borderWidth: 2,
    borderRadius: 999,
  },
  circle1: {
    width: 120,
    height: 120,
    borderColor: '#06B6D4',
    top: 20,
    left: 20,
    opacity: 0.3,
  },
  circle2: {
    width: 90,
    height: 90,
    borderColor: '#FB923C',
    bottom: 20,
    right: 20,
    opacity: 0.3,
  },
  square: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderWidth: 1,
    transform: [{ rotate: '45deg' }],
  },
  square1: {
    borderColor: '#60A5FA',
    top: '50%',
    left: '25%',
    opacity: 0.3,
  },
  heroText: {
    alignItems: 'center',
    zIndex: 10,
  },
  heroTitle: {
    fontSize: 48,
    fontWeight: 'bold',
    color: 'white',
    letterSpacing: 2,
  },
  heroSubtitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 20,
    letterSpacing: 2,
  },
  designButton: {
    borderWidth: 2,
    borderColor: 'white',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 25,
    marginTop: 10,
  },
  designButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1,
  },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 30,
  },
  menuItem: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
  },
  menuIconContainer: {
    backgroundColor: '#F3F4F6',
    padding: 6,
    borderRadius: 12,
  },
  menuLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  seeAllText: {
    fontSize: 14,
    color: '#999',
    fontWeight: '500',
  },
  coursesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 16,
    marginBottom: 30,
  },
  courseCard: {
    width: '47%',
    backgroundColor: 'white',
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  courseImage: {
    height: 140,
    backgroundColor: '#E0E7FF',
  },
  courseImageStyle: {
    width: '100%',
    height: '100%',
  },
  courseInfo: {
    padding: 16,
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 6,
  },
  courseSubtitle: {
    fontSize: 13,
    color: '#666',
    marginBottom: 12,
    lineHeight: 18,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  startButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },
  categoryScroll: {
    marginBottom: 20,
  },
  categoryContent: {
    paddingHorizontal: 20,
    gap: 10,
  },
  categoryButton: {
    backgroundColor: 'white',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  eventGrid: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 16,
    marginBottom: 30,
  },
  eventCard: {
    flex: 1,
    height: 180,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#E0E7FF',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  eventImage: {
    width: '100%',
    height: '100%',
  },
  programScroll: {
    marginBottom: 20,
  },
  programContent: {
    paddingHorizontal: 20,
  },
  programCard: {
    width: 140,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginRight: 12,
    alignItems: 'center',
    borderRightWidth: 3,
    borderBottomWidth: 3,
    borderColor: '#3B82F6',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  programIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    overflow: 'hidden',
    marginBottom: 12,
    backgroundColor: '#E0E7FF',
  },
  programIcon: {
    width: '100%',
    height: '100%',
  },
  programTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    lineHeight: 16,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingVertical: 8,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  navLabel: {
    fontSize: 11,
    color: '#666',
    fontWeight: '500',
    marginTop: 4,
  },
  navLabelActive: {
    fontSize: 11,
    color: '#3B82F6',
    fontWeight: '600',
    marginTop: 4,
  },
})