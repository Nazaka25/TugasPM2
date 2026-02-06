import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useState } from 'react';

export default function CategoriesScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [selectedCategory, setSelectedCategory] = useState(null);

  const categories = [
    {
      id: 1,
      name: 'Fiksi Klasik',
      emoji: '📖',
      color: '#ff6b6b',
      bookCount: 24,
      description: 'Karya sastra klasik dari berbagai era',
    },
    {
      id: 2,
      name: 'Fiksi Ilmiah',
      emoji: '🚀',
      color: '#4ecdc4',
      bookCount: 18,
      description: 'Petualangan di dunia futuristik',
    },
    {
      id: 3,
      name: 'Fantasi',
      emoji: '🧙',
      color: '#a8e6cf',
      bookCount: 32,
      description: 'Dunia sihir dan makhluk mitologi',
    },
    {
      id: 4,
      name: 'Romantis',
      emoji: '💕',
      color: '#ff85c0',
      bookCount: 27,
      description: 'Cerita cinta yang menyentuh hati',
    },
    {
      id: 5,
      name: 'Drama',
      emoji: '🎭',
      color: '#feca57',
      bookCount: 15,
      description: 'Cerita penuh ketegangan dan emosi',
    },
    {
      id: 6,
      name: 'Misteri',
      emoji: '🔍',
      color: '#48dbfb',
      bookCount: 21,
      description: 'Cerita penuh teka-teki dan kejutan',
    },
    {
      id: 7,
      name: 'Self-Help',
      emoji: '💡',
      color: '#feca57',
      bookCount: 19,
      description: 'Pengembangan diri dan motivasi',
    },
    {
      id: 8,
      name: 'Biografi',
      emoji: '👤',
      color: '#a29bfe',
      bookCount: 14,
      description: 'Kisah hidup tokoh-tokoh inspiratif',
    },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.tint }]}>
        <Text style={styles.headerTitle}>📚 Kategori Buku</Text>
        <Text style={styles.headerSubtitle}>Jelajahi berbagai genre</Text>
      </View>

      {/* Categories Grid */}
      <View style={styles.section}>
        <View style={styles.gridContainer}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryCard,
                { backgroundColor: category.color },
                selectedCategory === category.id && styles.selectedCard,
              ]}
              onPress={() => setSelectedCategory(selectedCategory === category.id ? null : category.id)}>
              <Text style={styles.emoji}>{category.emoji}</Text>
              <Text style={styles.categoryName}>{category.name}</Text>
              <Text style={styles.bookCountBadge}>{category.bookCount}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Category Details */}
      {selectedCategory !== null && (
        <View style={[styles.detailsSection, { backgroundColor: colorScheme === 'dark' ? '#333' : '#f9f9f9' }]}>
          {categories.map(
            (category) =>
              category.id === selectedCategory && (
                <View key={category.id} style={styles.detailContent}>
                  <Text style={[styles.detailsTitle, { color: colors.text }]}>
                    {category.emoji} {category.name}
                  </Text>
                  <Text style={[styles.detailsDescription, { color: colors.tabIconDefault }]}>
                    {category.description}
                  </Text>
                  <View
                    style={[
                      styles.bookCountInfo,
                      { backgroundColor: category.color },
                    ]}>
                    <Text style={styles.bookCountText}>
                      Total {category.bookCount} buku tersedia
                    </Text>
                  </View>

                  {/* Popular Books in Category */}
                  <Text style={[styles.popularTitle, { color: colors.text }]}>
                    📖 Buku Populer di Kategori Ini
                  </Text>
                  <View style={styles.booksList}>
                    {[1, 2, 3].map((index) => (
                      <TouchableOpacity
                        key={index}
                        style={[
                          styles.bookItem,
                          {
                            backgroundColor: colorScheme === 'dark' ? '#444' : '#fff',
                            borderLeftColor: category.color,
                          },
                        ]}>
                        <View style={styles.bookItemContent}>
                          <Text
                            style={[styles.bookItemTitle, { color: colors.text }]}
                            numberOfLines={1}>
                            Book Title {index}
                          </Text>
                          <Text
                            style={[
                              styles.bookItemAuthor,
                              { color: colors.tabIconDefault },
                            ]}
                            numberOfLines={1}>
                            Author Name
                          </Text>
                        </View>
                        <TouchableOpacity
                          style={[styles.readBtn, { backgroundColor: category.color }]}>
                          <Text style={styles.readBtnText}>Baca</Text>
                        </TouchableOpacity>
                      </TouchableOpacity>
                    ))}
                  </View>

                  <TouchableOpacity
                    style={[styles.viewAllBtn, { backgroundColor: category.color }]}>
                    <Text style={styles.viewAllBtnText}>Lihat Semua Buku →</Text>
                  </TouchableOpacity>
                </View>
              )
          )}
        </View>
      )}

      {/* Browse Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          🎯 Tips Browsing
        </Text>
        <View
          style={[
            styles.tipCard,
            { backgroundColor: colorScheme === 'dark' ? '#444' : '#f0f7ff' },
          ]}>
          <Text style={[styles.tipText, { color: colors.text }]}>
            💡 Pilih kategori untuk melihat detail dan rekomendasi buku di setiap genre!
          </Text>
        </View>
      </View>

      {/* Collection Stats */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          📊 Koleksi Perpustakaan
        </Text>
        <View style={styles.statsGrid}>
          <View style={[styles.statItem, { backgroundColor: colorScheme === 'dark' ? '#333' : '#f5f5f5' }]}>
            <Text style={styles.statEmoji}>📚</Text>
            <Text style={[styles.statValue, { color: colors.text }]}>
              {categories.reduce((acc, cat) => acc + cat.bookCount, 0)}
            </Text>
            <Text style={[styles.statLabel, { color: colors.tabIconDefault }]}>
              Total Buku
            </Text>
          </View>
          <View style={[styles.statItem, { backgroundColor: colorScheme === 'dark' ? '#333' : '#f5f5f5' }]}>
            <Text style={styles.statEmoji}>🏷️</Text>
            <Text style={[styles.statValue, { color: colors.text }]}>
              {categories.length}
            </Text>
            <Text style={[styles.statLabel, { color: colors.tabIconDefault }]}>
              Kategori
            </Text>
          </View>
        </View>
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
  section: {
    padding: 15,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: '48%',
    aspectRatio: 1.2,
    borderRadius: 15,
    padding: 15,
    justifyContent: 'space-between',
    alignItems: 'center',
    opacity: 0.9,
  },
  selectedCard: {
    opacity: 1,
    borderWidth: 3,
    borderColor: '#fff',
  },
  emoji: {
    fontSize: 40,
    marginBottom: 5,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  bookCountBadge: {
    marginTop: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    color: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    fontSize: 12,
    fontWeight: '600',
  },
  detailsSection: {
    margin: 15,
    padding: 15,
    borderRadius: 15,
  },
  detailContent: {
    gap: 15,
  },
  detailsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  detailsDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  bookCountInfo: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  bookCountText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 13,
  },
  popularTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
  },
  booksList: {
    gap: 10,
  },
  bookItem: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 10,
    borderLeftWidth: 4,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bookItemContent: {
    flex: 1,
    marginRight: 10,
  },
  bookItemTitle: {
    fontSize: 13,
    fontWeight: 'bold',
  },
  bookItemAuthor: {
    fontSize: 11,
    marginTop: 4,
  },
  readBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  readBtnText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
  },
  viewAllBtn: {
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  viewAllBtnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
  },
  tipCard: {
    padding: 15,
    borderRadius: 10,
  },
  tipText: {
    fontSize: 14,
    lineHeight: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  statItem: {
    flex: 1,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  statEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    textAlign: 'center',
  },
});
