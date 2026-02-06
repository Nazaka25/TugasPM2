import { ScrollView, StyleSheet, Text, TouchableOpacity, View, ProgressBarAndroid } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useState } from 'react';

export default function MyBooksScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [filter, setFilter] = useState('borrowed');

  const myBooks = [
    {
      id: 1,
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      dueDate: '2026-02-10',
      daysLeft: 4,
      progress: 65,
    },
    {
      id: 2,
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      dueDate: '2026-02-08',
      daysLeft: 2,
      progress: 45,
    },
    {
      id: 3,
      title: '1984',
      author: 'George Orwell',
      dueDate: '2026-03-05',
      daysLeft: 27,
      progress: 30,
    },
  ];

  const returnedBooks = [
    {
      id: 4,
      title: 'Pride and Prejudice',
      author: 'Jane Austen',
      returnDate: '2026-01-20',
      rating: 5,
    },
    {
      id: 5,
      title: 'The Hobbit',
      author: 'J.R.R. Tolkien',
      returnDate: '2026-01-15',
      rating: 4.5,
    },
  ];

  const filteredBooks = filter === 'borrowed' ? myBooks : returnedBooks;

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.tint }]}>
        <Text style={styles.headerTitle}>📚 Buku Saya</Text>
        <Text style={styles.headerSubtitle}>Kelola pinjaman buku Anda</Text>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={[styles.statCard, { backgroundColor: colors.tint }]}>
          <Text style={styles.statNumber}>{myBooks.length}</Text>
          <Text style={styles.statLabel}>Sedang Dipinjam</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: '#4ecdc4' }]}>
          <Text style={styles.statNumber}>{returnedBooks.length}</Text>
          <Text style={styles.statLabel}>Sudah Dikembalikan</Text>
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[
            styles.tab,
            filter === 'borrowed' && [styles.activeTab, { borderBottomColor: colors.tint }],
          ]}
          onPress={() => setFilter('borrowed')}>
          <Text style={[styles.tabText, filter === 'borrowed' && { color: colors.tint, fontWeight: '700' }]}>
            Dipinjam
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tab,
            filter === 'returned' && [styles.activeTab, { borderBottomColor: colors.tint }],
          ]}
          onPress={() => setFilter('returned')}>
          <Text style={[styles.tabText, filter === 'returned' && { color: colors.tint, fontWeight: '700' }]}>
            Dikembalikan
          </Text>
        </TouchableOpacity>
      </View>

      {/* Books List */}
      <View style={styles.section}>
        {filter === 'borrowed' ? (
          <>
            {myBooks.map((book) => (
              <View
                key={book.id}
                style={[
                  styles.bookCard,
                  { backgroundColor: colorScheme === 'dark' ? '#333' : '#f5f5f5' },
                ]}>
                <View style={styles.bookInfo}>
                  <Text style={[styles.bookTitle, { color: colors.text }]}>{book.title}</Text>
                  <Text style={[styles.bookAuthor, { color: colors.tabIconDefault }]}>
                    {book.author}
                  </Text>

                  {/* Progress */}
                  <View style={styles.progressSection}>
                    <View style={styles.progressHeader}>
                      <Text style={[styles.progressLabel, { color: colors.text }]}>Progress</Text>
                      <Text style={[styles.progressPercent, { color: colors.tint }]}>
                        {book.progress}%
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.progressBar,
                        { backgroundColor: colorScheme === 'dark' ? '#555' : '#ddd' },
                      ]}>
                      <View
                        style={[
                          styles.progressFill,
                          { width: `${book.progress}%`, backgroundColor: colors.tint },
                        ]}
                      />
                    </View>
                  </View>

                  {/* Due Date */}
                  <View style={styles.dueSection}>
                    <Text style={[styles.dueLabel, { color: colors.tabIconDefault }]}>
                      📅 Kembali: {book.dueDate}
                    </Text>
                    <View
                      style={[
                        styles.daysTag,
                        {
                          backgroundColor:
                            book.daysLeft <= 3 ? '#ffebee' : '#e8f5e9',
                        },
                      ]}>
                      <Text
                        style={{
                          color: book.daysLeft <= 3 ? '#d32f2f' : '#388e3c',
                          fontSize: 12,
                          fontWeight: '600',
                        }}>
                        {book.daysLeft} hari tersisa
                      </Text>
                    </View>
                  </View>
                </View>

                {/* Action Buttons */}
                <View style={styles.actionButtons}>
                  <TouchableOpacity style={[styles.actionBtn, { backgroundColor: colors.tint }]}>
                    <Text style={styles.actionBtnText}>Perpanjang</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.actionBtn,
                      { backgroundColor: '#51cf66' },
                    ]}>
                    <Text style={styles.actionBtnText}>Kembalikan</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </>
        ) : (
          <>
            {returnedBooks.map((book) => (
              <View
                key={book.id}
                style={[
                  styles.bookCard,
                  { backgroundColor: colorScheme === 'dark' ? '#333' : '#f5f5f5' },
                ]}>
                <View style={styles.bookInfo}>
                  <Text style={[styles.bookTitle, { color: colors.text }]}>{book.title}</Text>
                  <Text style={[styles.bookAuthor, { color: colors.tabIconDefault }]}>
                    {book.author}
                  </Text>
                  <Text style={[styles.returnDate, { color: colors.tabIconDefault }]}>
                    📅 Dikembalikan: {book.returnDate}
                  </Text>
                  <View style={styles.ratingContainer}>
                    <Text style={styles.ratingText}>⭐ {book.rating}</Text>
                  </View>
                </View>

                <TouchableOpacity style={[styles.rereviewBtn, { backgroundColor: colors.tint }]}>
                  <Text style={styles.actionBtnText}>Baca Ulang</Text>
                </TouchableOpacity>
              </View>
            ))}
          </>
        )}
      </View>

      {/* Reminder Section */}
      {filter === 'borrowed' && (
        <View style={[styles.reminderSection, { backgroundColor: colorScheme === 'dark' ? '#333' : '#fff3e0' }]}>
          <Text style={styles.reminderEmoji}>⏰</Text>
          <Text style={[styles.reminderTitle, { color: colors.text }]}>Pengingat Penting</Text>
          <Text style={[styles.reminderText, { color: colors.tabIconDefault }]}>
            Jangan lupa kembalikan buku sebelum tanggal jatuh tempo untuk menghindari denda keterlambatan.
          </Text>
        </View>
      )}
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
  tabContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingHorizontal: 15,
  },
  tab: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomWidth: 3,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  section: {
    padding: 15,
  },
  bookCard: {
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  bookInfo: {
    marginBottom: 15,
  },
  bookTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  bookAuthor: {
    fontSize: 13,
    marginBottom: 12,
  },
  progressSection: {
    marginBottom: 12,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  progressLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  progressPercent: {
    fontSize: 12,
    fontWeight: '700',
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  dueSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dueLabel: {
    fontSize: 12,
  },
  daysTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  actionBtnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },
  returnDate: {
    fontSize: 12,
    marginVertical: 8,
  },
  ratingContainer: {
    marginTop: 8,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: '600',
  },
  rereviewBtn: {
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  reminderSection: {
    margin: 15,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  reminderEmoji: {
    fontSize: 32,
    marginBottom: 10,
  },
  reminderTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  reminderText: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
  },
});
