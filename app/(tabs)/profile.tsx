import { ScrollView, StyleSheet, Text, TouchableOpacity, View, Alert } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  // Sample user data
  const user = {
    name: 'Ahmad Rizki',
    email: 'ahmad.rizki@email.com',
    memberId: 'LIB-2024-001',
    joinDate: '15 Januari 2024',
    totalBorrowed: 45,
    totalReturned: 43,
    overdue: 1,
    fineBalance: 0,
    memberStatus: 'Aktif',
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Apakah Anda yakin ingin keluar?', [
      { text: 'Batal', onPress: () => {}, style: 'cancel' },
      { text: 'Ya, Keluar', onPress: () => alert('Logout berhasil'), style: 'destructive' },
    ]);
  };

  const menuItems = [
    {
      id: 1,
      icon: '👤',
      title: 'Edit Profil',
      description: 'Ubah informasi pribadi Anda',
      action: () => alert('Edit Profil'),
    },
    {
      id: 2,
      icon: '🔐',
      title: 'Ubah Kata Sandi',
      description: 'Perbarui keamanan akun Anda',
      action: () => alert('Ubah Kata Sandi'),
    },
    {
      id: 3,
      icon: '🔔',
      title: 'Notifikasi',
      description: 'Kelola pengaturan notifikasi',
      action: () => alert('Pengaturan Notifikasi'),
    },
    {
      id: 4,
      icon: '📜',
      title: 'Riwayat Peminjaman',
      description: 'Lihat riwayat peminjaman lengkap',
      action: () => alert('Riwayat Peminjaman'),
    },
    {
      id: 5,
      icon: '⭐',
      title: 'Rating & Review',
      description: 'Lihat review buku Anda',
      action: () => alert('Rating & Review'),
    },
    {
      id: 6,
      icon: '❓',
      title: 'Bantuan & FAQ',
      description: 'Dapatkan bantuan dan pertanyaan umum',
      action: () => alert('Bantuan & FAQ'),
    },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Profile Header */}
      <View style={[styles.profileHeader, { backgroundColor: colors.tint }]}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatar}>👤</Text>
        </View>
        <Text style={styles.userName}>{user.name}</Text>
        <Text style={styles.userEmail}>{user.email}</Text>
        <View style={styles.memberBadge}>
          <Text style={styles.memberText}>ID: {user.memberId}</Text>
        </View>
      </View>

      {/* Member Status Card */}
      <View style={styles.section}>
        <View
          style={[
            styles.statusCard,
            { backgroundColor: colorScheme === 'dark' ? '#333' : '#f5f5f5' },
          ]}>
          <View style={styles.statusLeft}>
            <Text style={styles.statusEmoji}>✨</Text>
            <View>
              <Text style={[styles.statusTitle, { color: colors.text }]}>
                Status Keanggotaan
              </Text>
              <Text style={[styles.statusValue, { color: colors.tint }]}>
                {user.memberStatus}
              </Text>
            </View>
          </View>
          <View style={styles.statusRight}>
            <Text style={[styles.joinText, { color: colors.tabIconDefault }]}>
              Sejak {user.joinDate}
            </Text>
          </View>
        </View>
      </View>

      {/* Stats Grid */}
      <View style={styles.section}>
        <View style={styles.statsGrid}>
          <View
            style={[
              styles.statBox,
              {
                backgroundColor: colorScheme === 'dark' ? '#333' : '#f5f5f5',
              },
            ]}>
            <Text style={styles.statIcon}>📚</Text>
            <Text style={[styles.statNumber, { color: colors.text }]}>
              {user.totalBorrowed}
            </Text>
            <Text style={[styles.statName, { color: colors.tabIconDefault }]}>
              Total Dipinjam
            </Text>
          </View>
          <View
            style={[
              styles.statBox,
              {
                backgroundColor: colorScheme === 'dark' ? '#333' : '#f5f5f5',
              },
            ]}>
            <Text style={styles.statIcon}>✅</Text>
            <Text style={[styles.statNumber, { color: colors.text }]}>
              {user.totalReturned}
            </Text>
            <Text style={[styles.statName, { color: colors.tabIconDefault }]}>
              Dikembalikan
            </Text>
          </View>
        </View>

        <View style={styles.statsGrid}>
          <View
            style={[
              styles.statBox,
              {
                backgroundColor: colorScheme === 'dark' ? '#333' : '#fff3e0',
              },
            ]}>
            <Text style={styles.statIcon}>⏰</Text>
            <Text style={[styles.statNumber, { color: '#ff9800' }]}>
              {user.overdue}
            </Text>
            <Text style={[styles.statName, { color: '#ff9800' }]}>
              Jatuh Tempo
            </Text>
          </View>
          <View
            style={[
              styles.statBox,
              {
                backgroundColor: colorScheme === 'dark' ? '#333' : '#f5f5f5',
              },
            ]}>
            <Text style={styles.statIcon}>💰</Text>
            <Text style={[styles.statNumber, { color: colors.text }]}>
              Rp {user.fineBalance}
            </Text>
            <Text style={[styles.statName, { color: colors.tabIconDefault }]}>
              Denda
            </Text>
          </View>
        </View>
      </View>

      {/* Menu Items */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>⚙️ Pengaturan</Text>
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.menuItem,
              { backgroundColor: colorScheme === 'dark' ? '#333' : '#f5f5f5' },
            ]}
            onPress={item.action}>
            <Text style={styles.menuIcon}>{item.icon}</Text>
            <View style={styles.menuContent}>
              <Text style={[styles.menuTitle, { color: colors.text }]}>
                {item.title}
              </Text>
              <Text style={[styles.menuDescription, { color: colors.tabIconDefault }]}>
                {item.description}
              </Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* App Info Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>ℹ️ Tentang Aplikasi</Text>
        <View
          style={[
            styles.infoCard,
            { backgroundColor: colorScheme === 'dark' ? '#333' : '#f5f5f5' },
          ]}>
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: colors.tabIconDefault }]}>
              Versi
            </Text>
            <Text style={[styles.infoValue, { color: colors.text }]}>1.0.0</Text>
          </View>
          <View style={[styles.divider, { backgroundColor: colorScheme === 'dark' ? '#555' : '#ddd' }]} />
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: colors.tabIconDefault }]}>
              Pengembang
            </Text>
            <Text style={[styles.infoValue, { color: colors.text }]}>
              Perpustakaan Digital
            </Text>
          </View>
        </View>
      </View>

      {/* Logout Button */}
      <View style={styles.section}>
        <TouchableOpacity
          style={[styles.logoutBtn, { backgroundColor: '#ff6b6b' }]}
          onPress={handleLogout}>
          <Text style={styles.logoutBtnText}>🚪 Keluar Akun</Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: colors.tabIconDefault }]}>
          © 2024 Perpustakaan Digital
        </Text>
        <Text style={[styles.footerText, { color: colors.tabIconDefault }]}>
          Semua hak dilindungi
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  profileHeader: {
    padding: 30,
    paddingTop: 40,
    paddingBottom: 30,
    alignItems: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatar: {
    fontSize: 40,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 13,
    color: '#fff',
    opacity: 0.9,
    marginBottom: 15,
  },
  memberBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 20,
  },
  memberText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  section: {
    padding: 15,
  },
  statusCard: {
    flexDirection: 'row',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  statusEmoji: {
    fontSize: 24,
  },
  statusTitle: {
    fontSize: 12,
    marginBottom: 4,
  },
  statusValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  statusRight: {},
  joinText: {
    fontSize: 11,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
  statBox: {
    flex: 1,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statName: {
    fontSize: 12,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
  },
  menuItem: {
    flexDirection: 'row',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
  },
  menuIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 3,
  },
  menuDescription: {
    fontSize: 12,
  },
  menuArrow: {
    fontSize: 20,
    color: '#999',
  },
  infoCard: {
    padding: 15,
    borderRadius: 10,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 13,
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '600',
  },
  divider: {
    height: 1,
  },
  logoutBtn: {
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  logoutBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    paddingVertical: 30,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 11,
    marginVertical: 2,
  },
});
