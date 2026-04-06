import React, { useState } from 'react';
import {
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  View as RNView,
} from 'react-native';
import { Text, View } from '@/components/Themed';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../constants/Colors';
import { Image } from 'expo-image';

import { useColorScheme } from '@/components/useColorScheme';

const CATEGORIES = ['Semua', 'Berita', 'Agenda', 'Pengumuman'];

const DATA = [
  {
    id: '1',
    type: 'Berita',
    title: 'Renovasi Balai Warga Unit 05 Selesai Tepat Waktu',
    time: '2 jam yang lalu',
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=400',
    summary: 'Ketua Karang Taruna memastikan fasilitas kini dapat digunakan untuk kegiatan warga.',
  },
  {
    id: '2',
    type: 'Agenda',
    title: 'Bakti Sosial Ramadhan & Pembagian Sembako',
    time: '15 April 2026',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=400',
    summary: 'Kegiatan tahunan Karang Taruna untuk membantu saudara-saudara kita yang membutuhkan.',
  },
  {
    id: '3',
    type: 'Pengumuman',
    title: 'Pendaftaran Anggota Baru Karang Taruna Unit 05',
    time: '3 hari yang lalu',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=400',
    summary: 'Kesempatan bagi pemuda-pemudi Unit 05 untuk berkontribusi bagi lingkungan.',
  },
];

export default function NewsFeedScreen() {
  const theme = useColorScheme() ?? 'light';
  const colors = Colors[theme];
  const [activeCategory, setActiveCategory] = useState('Semua');

  const renderItem = ({ item }: { item: typeof DATA[0] }) => (
    <TouchableOpacity style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Image source={item.image} style={styles.cardImage} transition={400} />
      <View style={styles.cardContent}>
        <View style={styles.tagContainer}>
          <View style={[styles.tag, { backgroundColor: getTagColor(item.type) + '20' }]}>
            <Text style={[styles.tagText, { color: getTagColor(item.type) }]}>{item.type}</Text>
          </View>
          <Text style={[styles.timeText, { color: colors.tabIconDefault }]}>{item.time}</Text>
        </View>
        <Text style={[styles.cardTitle, { color: colors.text }]}>{item.title}</Text>
        <Text style={[styles.cardSummary, { color: colors.tabIconDefault }]} numberOfLines={2}>{item.summary}</Text>
      </View>
    </TouchableOpacity>
  );

  const getTagColor = (type: string) => {
    switch (type) {
      case 'Berita': return theme === 'dark' ? '#60a5fa' : '#3b82f6';
      case 'Agenda': return theme === 'dark' ? '#fbbf24' : '#f59e0b';
      case 'Pengumuman': return theme === 'dark' ? '#f87171' : '#ef4444';
      default: return colors.tint;
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Search & Header */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Berita & Agenda</Text>
        <TouchableOpacity style={[styles.searchButton, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="search-outline" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      {/* Categories */}
      <View style={styles.categoryContainer}>
        <FlatList
          data={CATEGORIES}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => setActiveCategory(item)}
              style={[
                styles.categoryItem,
                { backgroundColor: colors.card, borderColor: colors.border },
                activeCategory === item && [styles.categoryItemActive, { backgroundColor: colors.tint, borderColor: colors.tint }],
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  { color: colors.tabIconDefault },
                  activeCategory === item && styles.categoryTextActive,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item}
        />
      </View>

      <FlatList
        data={DATA}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 24,
    backgroundColor: 'transparent',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  searchButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  categoryContainer: {
    paddingLeft: 24,
    marginBottom: 24,
    backgroundColor: 'transparent',
  },
  categoryItem: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
  },
  categoryItemActive: {
    // Dynamic styles applied inline
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: '#fff',
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  card: {
    borderRadius: 24,
    marginBottom: 24,
    overflow: 'hidden',
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  cardImage: {
    width: '100%',
    height: 180,
  },
  cardContent: {
    padding: 20,
    backgroundColor: 'transparent',
  },
  tagContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    backgroundColor: 'transparent',
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  tagText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  timeText: {
    fontSize: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  cardSummary: {
    fontSize: 14,
    lineHeight: 22,
  },
});
