import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useState } from 'react';

export default function SearchScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [searchText, setSearchText] = useState('');

  const allBooks = [
    { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', category: 'Fiksi Klasik' },
    { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee', category: 'Drama' },
    { id: 3, title: '1984', author: 'George Orwell', category: 'Distopia' },
    { id: 4, title: 'Pride and Prejudice', author: 'Jane Austen', category: 'Romantis' },
    { id: 5, title: 'The Hobbit', author: 'J.R.R. Tolkien', category: 'Fantasi' },
    { id: 6, title: 'Dune', author: 'Frank Herbert', category: 'Fiksi Ilmiah' },
    { id: 7, title: 'Atomic Habits', author: 'James Clear', category: 'Self-Help' },
    { id: 8, title: 'The Midnight Library', author: 'Matt Haig', category: 'Fantasi Kontemporer' },
  ];

  const filteredBooks = allBooks.filter(
    (book) =>
      book.title.toLowerCase().includes(searchText.toLowerCase()) ||
      book.author.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Search Header */}
      <View style={[styles.searchHeader, { backgroundColor: colors.tint }]}>
        <Text style={styles.headerTitle}>🔍 Cari Buku</Text>
        <Text style={styles.headerSubtitle}>Temukan buku favorit Anda</Text>
      </View>

      {/* Search Input */}
      <View style={styles.section}>
        <TextInput
          style={[
            styles.searchInput,
            {
              backgroundColor: colorScheme === 'dark' ? '#333' : '#f5f5f5',
              color: colors.text,
              borderColor: colors.tint,
            },
          ]}
          placeholder="Cari judul atau penulis..."
          placeholderTextColor={colors.tabIconDefault}
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      {/* Filter Buttons */}
      <View style={styles.filterContainer}>
        <TouchableOpacity style={[styles.filterBtn, { backgroundColor: colors.tint }]}>
          <Text style={styles.filterBtnText}>Terbaru</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.filterBtn, { backgroundColor: colorScheme === 'dark' ? '#444' : '#e0e0e0' }]}>
          <Text style={[styles.filterBtnText, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}>Rating Tinggi</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.filterBtn, { backgroundColor: colorScheme === 'dark' ? '#444' : '#e0e0e0' }]}>
          <Text style={[styles.filterBtnText, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}>Populer</Text>
        </TouchableOpacity>
      </View>

      {/* Search Results */}
      <View style={styles.section}>
        <Text style={[styles.resultTitle, { color: colors.text }]}>
          Hasil Pencarian ({filteredBooks.length})
        </Text>

        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <TouchableOpacity
              key={book.id}
              style={[
                styles.resultCard,
                { backgroundColor: colorScheme === 'dark' ? '#333' : '#f5f5f5' },
              ]}>
              <View style={styles.bookInfo}>
                <Text style={[styles.bookTitle, { color: colors.text }]}>{book.title}</Text>
                <Text style={[styles.bookAuthor, { color: colors.tabIconDefault }]}>
                  {book.author}
                </Text>
                <View style={styles.categoryTag}>
                  <Text style={styles.categoryText}>{book.category}</Text>
                </View>
              </View>
              <TouchableOpacity style={[styles.addBtn, { backgroundColor: colors.tint }]}>
                <Text style={styles.addBtnText}>+</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>📭</Text>
            <Text style={[styles.emptyText, { color: colors.text }]}>
              Tidak ada buku yang sesuai
            </Text>
            <Text style={[styles.emptySubtext, { color: colors.tabIconDefault }]}>
              Coba gunakan kata kunci lain
            </Text>
          </View>
        )}
      </View>

      {/* Popular Searches */}
      {searchText === '' && (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>🔥 Pencarian Populer</Text>
          <View style={styles.tagsContainer}>
            {['Fantasi', 'Fiksi Ilmiah', 'Romantis', 'Drama', 'Self-Help'].map((tag, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.tag, { backgroundColor: colorScheme === 'dark' ? '#444' : '#e0e0e0' }]}>
                <Text style={[styles.tagText, { color: colors.text }]}>{tag}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchHeader: {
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
  section: {
    padding: 15,
  },
  searchInput: {
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    gap: 10,
    marginBottom: 15,
  },
  filterBtn: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  filterBtnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 15,
  },
  resultCard: {
    flexDirection: 'row',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bookInfo: {
    flex: 1,
  },
  bookTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  bookAuthor: {
    fontSize: 12,
    marginBottom: 8,
  },
  categoryTag: {
    backgroundColor: '#e3f2fd',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  categoryText: {
    fontSize: 11,
    color: '#1976d2',
    fontWeight: '500',
  },
  addBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  addBtnText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
  },
  emptySubtext: {
    fontSize: 13,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  tagText: {
    fontSize: 13,
    fontWeight: '500',
  },
});
