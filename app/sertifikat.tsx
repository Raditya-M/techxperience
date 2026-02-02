import { Feather } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export default function Sertifikat() {
  const router = useRouter()

  const certificates = [
    { icon: 'lock', title: 'Dasar Jaringan', isLocked: true, color: '#94a3b8' },
    { icon: 'lock', title: 'Master Jaringan', isLocked: true, color: '#94a3b8' },
    { icon: 'lock', title: 'Dasar MySql', isLocked: true, color: '#94a3b8' },
    { icon: 'lock', title: 'Dasar Frontend', isLocked: true, color: '#94a3b8' },
    { icon: 'lock', title: 'Master MySql', isLocked: true, color: '#94a3b8' },
    { icon: 'lock', title: 'Dasar Design', isLocked: true, color: '#94a3b8' },
    { icon: 'lock', title: 'Master Jaringan', isLocked: true, color: '#94a3b8' },
    { icon: 'users', title: 'Master AI', isCompleted: true, color: '#14B8A6' },
  ]

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Feather name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Sertifikat</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Certificate Grid */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.gridContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          {certificates.map((cert, index) => (
            <CertificateCard
              key={index}
              icon={cert.icon}
              title={cert.title}
              isCompleted={cert.isCompleted}
              isLocked={cert.isLocked}
              color={cert.color}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  )
}

function CertificateCard({ icon, title, isCompleted, isLocked, color }: any) {
  return (
    <TouchableOpacity 
      style={[styles.card, isLocked && styles.cardLocked]}
      disabled={isLocked}
      activeOpacity={0.7}
    >
      {isCompleted && (
        <View style={styles.checkmark}>
          <Feather name="check" size={14} color="#fff" />
        </View>
      )}
      <View style={[styles.iconContainer, { backgroundColor: color + '15' }]}>
        <View style={[styles.iconCircle, { borderColor: color }]}>
          <Feather 
            name={icon} 
            size={32} 
            color={isLocked ? '#94a3b8' : color} 
          />
        </View>
      </View>
      <Text style={[styles.title, isLocked && styles.titleLocked]}>{title}</Text>
    </TouchableOpacity>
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
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
  },
  scrollView: {
    flex: 1,
  },
  gridContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f1f5f9',
    position: 'relative',
  },
  cardLocked: {
    opacity: 0.5,
  },
  checkmark: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  iconContainer: {
    marginBottom: 12,
    borderRadius: 50,
    padding: 8,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 13,
    fontWeight: '600',
    color: '#000',
    textAlign: 'center',
    marginTop: 4,
  },
  titleLocked: {
    color: '#94a3b8',
  },
})