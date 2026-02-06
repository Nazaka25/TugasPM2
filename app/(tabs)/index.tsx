import { Image } from 'expo-image';
import { Platform, StyleSheet, ScrollView, Text, TouchableOpacity, View } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const popularBooks = [
    { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', rating: 4.5, borrowed: false },
    { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee', rating: 4.8, borrowed: true },
    { id: 3, title: '1984', author: 'George Orwell', rating: 4.6, borrowed: false },
    { id: 4, title: 'Pride and Prejudice', author: 'Jane Austen', rating: 4.7, borrowed: false },
    { id: 5, title: 'The Hobbit', author: 'J.R.R. Tolkien', rating: 4.9, borrowed: true },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.tint }]}>
        <Text style={styles.headerTitle}>📚 Perpustakaan Digital</Text>
        <Text style={styles.headerSubtitle}>Selamat datang kembali!</Text>
      </View>

      {/* Stats Section */}
      <View style={styles.statsContainer}>
        <View style={[styles.statCard, { backgroundColor: colors.tabIconDefault }]}>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Buku Dipinjam</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: colors.tabIconDefault }]}>
          <Text style={styles.statNumber}>3</Text>
          <Text style={styles.statLabel}>Kembali Hari Ini</Text>
        </View>
      </View>

      {/* Popular Books Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>📖 Buku Populer</Text>
        
        {popularBooks.map((book) => (
          <TouchableOpacity
            key={book.id}
            style={[
              styles.bookCard,
              {
                backgroundColor: colorScheme === 'dark' ? '#333' : '#f5f5f5',
                borderLeftColor: book.borrowed ? '#ff6b6b' : colors.tint,
              },
            ]}>
            <View style={styles.bookInfo}>
              <Text style={[styles.bookTitle, { color: colors.text }]}>{book.title}</Text>
              <Text style={[styles.bookAuthor, { color: colors.tabIconDefault }]}>
                oleh {book.author}
              </Text>
              <View style={styles.bookFooter}>
                <Text style={styles.rating}>⭐ {book.rating}</Text>
                <Text
                  style={[
                    styles.status,
                    { color: book.borrowed ? '#ff6b6b' : '#51cf66' },
                  ]}>
                  {book.borrowed ? 'Dipinjam' : 'Tersedia'}
                </Text>
              </View>
            </View>
            <TouchableOpacity style={[styles.borrowBtn, { backgroundColor: colors.tint }]}>
              <Text style={styles.borrowBtnText}>{book.borrowed ? 'Perpanjang' : 'Pinjam'}</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>⚡ Akses Cepat</Text>
        <View style={styles.actionGrid}>
          <TouchableOpacity style={[styles.actionCard, { backgroundColor: '#4ecdc4' }]}>
            <Text style={styles.actionEmoji}>📚</Text>
            <Text style={styles.actionText}>Pinjam Baru</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionCard, { backgroundColor: '#f78fb3' }]}>
            <Text style={styles.actionEmoji}>🔍</Text>
            <Text style={styles.actionText}>Cari Buku</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionCard, { backgroundColor: '#feca57' }]}>
            <Text style={styles.actionEmoji}>📋</Text>
            <Text style={styles.actionText}>Riwayat</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionCard, { backgroundColor: '#48dbfb' }]}>
            <Text style={styles.actionEmoji}>⚙️</Text>
            <Text style={styles.actionText}>Pengaturan</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Tips Section */}
      <View style={[styles.section, styles.tipsSection]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>💡 Tips</Text>
        <Text style={[styles.tipText, { color: colors.tabIconDefault }]}>
          Jangan lupa kembalikan buku sebelum tanggal jatuh tempo untuk menghindari denda!
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 30,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
  },
  statsContainer: {
    flexDirection: 'row',
    padding: 15,
    gap: 10,
  },
  statCard: {
    flex: 1,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  statLabel: {
    fontSize: 12,
    color: '#fff',
    marginTop: 5,
  },
  section: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
  },
  bookCard: {
    flexDirection: 'row',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 4,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bookInfo: {
    flex: 1,
  },
  bookTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  bookAuthor: {
    fontSize: 13,
    marginBottom: 8,
  },
  bookFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rating: {
    fontSize: 12,
    fontWeight: '600',
  },
  status: {
    fontSize: 12,
    fontWeight: '600',
  },
  borrowBtn: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
    marginLeft: 10,
  },
  borrowBtnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  actionCard: {
    width: '48%',
    paddingVertical: 20,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
  },
  tipsSection: {
    marginBottom: 30,
  },
  tipText: {
    fontSize: 13,
    lineHeight: 20,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
