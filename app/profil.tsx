import { Feather } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export default function Profile() {
  const router = useRouter()

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Feather name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profil</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* User Info */}
      <View style={styles.userSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>M</Text>
        </View>
        <View style={{ paddingLeft: 12 }}>
        <Text style={styles.userName}>Maroon</Text>
        <Text style={styles.userRole}>Graphic Design</Text>
        </View>
      </View>

      {/* Stats Card */}
      <View style={styles.statsCard}>
        <View style={styles.statItem}>
          <Feather name="book-open" size={22} color="#000" />
          <Text style={styles.statNumber}>10</Text>
          <Text style={styles.statLabel}>Jumlah Modul</Text>
        </View>
        
        <View style={styles.statDivider} />
        
        <View style={styles.statItem}>
          <Feather name="briefcase" size={22} color="#000" />
          <Text style={styles.statNumber}>7</Text>
          <Text style={styles.statLabel}>Ikut Event</Text>
        </View>
        
        <View style={styles.statDivider} />
        
        <TouchableOpacity onPress={() => router.push('/sertifikat')}>
        <View style={styles.statItem}>
          <Feather name="shield" size={22} color="#000" />
          <Text style={styles.statNumber}>367</Text>
          <Text style={styles.statLabel}>Total Sertifikat</Text>
        </View>
        </TouchableOpacity>
      </View>

      {/* Mora AI Card */}
      <View style={styles.moraCard}>
        <View style={styles.moraLeft}>
          <View style={styles.moraIcon}>
            <Feather name="cpu" size={18} color="#fff" />
          </View>
          <Text style={styles.moraText}>Mora AI</Text>
        </View>
        <TouchableOpacity style={styles.chatButton}>
          <Text style={styles.chatButtonText}>Chat Mora AI</Text>
        </TouchableOpacity>
      </View>

      {/* Menu Items */}
      <View style={styles.menuSection}>
        <MenuItem icon="user" title="Profil" />
        <MenuItem icon="bell" title="Notifikasi" />
        <MenuItem icon="clock" title="Riwayat aktivitas" />
        <MenuItem icon="file-text" title="Kebijakan privasi" />
        <MenuItem icon="help-circle" title="Bantuan" />
      </View>

      {/* Logout Button */}
      <TouchableOpacity
        onPress={() => router.replace('/')}
        style={styles.logoutButton}
      >
        <Feather name="log-out" size={20} color="#ef4444" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  )
}

function MenuItem({ icon, title }: { icon: any; title: string }) {
  return (
    <TouchableOpacity style={styles.menuItem}>
      <View style={styles.menuItemLeft}>
        <Feather name={icon} size={20} color="#3b82f6" />
        <Text style={styles.menuItemText}>{title}</Text>
      </View>
      <Feather name="chevron-right" size={20} color="#94a3b8" />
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
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
  },
  userSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#1e293b',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
    marginBottom: 4,
  },
  userRole: {
    fontSize: 14,
    color: '#94a3b8',
  },
  statsCard: {
    flexDirection: 'row',
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#3b82f6',
    backgroundColor: '#fff',
    marginBottom: 20,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#e2e8f0',
    marginHorizontal: 12,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: '#64748b',
    textAlign: 'center',
  },
  moraCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#f8fafc',
    marginBottom: 24,
  },
  moraLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  moraIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  moraText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  chatButton: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  chatButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  menuSection: {
    paddingHorizontal: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemText: {
    fontSize: 15,
    color: '#000',
    marginLeft: 12,
    fontWeight: '500',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    marginTop: 24,
    padding: 16,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#ef4444',
    backgroundColor: '#fff',
  },
  logoutText: {
    color: '#ef4444',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
})