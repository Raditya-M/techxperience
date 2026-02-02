import { Feather } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'

export default function Membership() {
  const router = useRouter()

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Feather name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Membership</Text>
        <TouchableOpacity>
          <Feather name="settings" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Intro Text */}
        <View style={styles.introSection}>
          <Text style={styles.introText}>Your the best,</Text>
          <Text style={styles.introSubtext}>
            Kamu mau membership dan bayar, orang kaya...
          </Text>
        </View>

        {/* Membership Card */}
        <View style={styles.membershipCard}>
          <View style={styles.cardContent}>
            <View style={styles.cardLeft}>
              <View style={styles.iconContainer}>
                <Feather name="award" size={32} color="#fff" />
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.cardTitle}>Gold</Text>
                <Text style={styles.cardSubtitle}>
                  Dapatkan 403 points lagi naik ke Platinum
                </Text>
              </View>
            </View>
            <Text style={styles.pointsText}>3021 Points</Text>
          </View>
          
          {/* Progress Bar */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '75%' }]} />
            </View>
          </View>
        </View>

        {/* Exchange Points Input */}
        <View style={styles.exchangeSection}>
          <TextInput
            style={styles.exchangeInput}
            placeholder="Tukarkan points yang kamu dapat menjadi uang"
            placeholderTextColor="#cbd5e1"
          />
        </View>

        {/* Empty Benefits Area */}
        <View style={styles.benefitsArea}>
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text>😍🫶💕</Text>
          </View>
        </View>

        {/* FAQ Button */}
        <TouchableOpacity style={styles.faqButton}>
          <Text style={styles.faqText}>FAQ</Text>
          <Feather name="arrow-right" size={20} color="#fff" />
        </TouchableOpacity>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e293b',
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
    fontWeight: '700',
    color: '#fff',
  },
  introSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  introText: {
    fontSize: 14,
    color: '#cbd5e1',
    marginBottom: 4,
  },
  introSubtext: {
    fontSize: 14,
    color: '#cbd5e1',
  },
  membershipCard: {
    marginHorizontal: 20,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  cardLeft: {
    flexDirection: 'row',
    flex: 1,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#f59e0b',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cardInfo: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#64748b',
    lineHeight: 16,
  },
  pointsText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#f59e0b',
  },
  progressContainer: {
    marginTop: 4,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e2e8f0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#1e293b',
    borderRadius: 4,
  },
  exchangeSection: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  exchangeInput: {
    backgroundColor: '#334155',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 14,
    color: '#fff',
    borderWidth: 1,
    borderColor: '#475569',
  },
  benefitsArea: {
    marginHorizontal: 20,
    height: 280,
    backgroundColor: '#334155',
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#475569',
  },
  faqButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    backgroundColor: '#0f172a',
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 18,
    marginBottom: 100,
  },
  faqText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#1e293b',
    paddingVertical: 8,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: '#334155',
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  navItemActive: {
    // Active state styling handled by icon/text color
  },
  navText: {
    fontSize: 11,
    color: '#94a3b8',
    marginTop: 4,
  },
  navTextActive: {
    color: '#3b82f6',
  },
})