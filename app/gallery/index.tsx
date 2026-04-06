import React from 'react';
import {
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  FlatList,
} from 'react-native';
import { Text, View } from '@/components/Themed';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../constants/Colors';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useColorScheme } from '@/components/useColorScheme';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 48 - 12) / 2;

const GALLERY_DATA = [
  { id: '1', title: 'Baksos Ramadhan 2026', image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=400', date: '05 April 2026' },
  { id: '2', title: 'Rapat Kerja Bulanan', image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=400', date: '04 April 2026' },
  { id: '3', title: 'Renovasi Balai Warga', image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=400', date: '02 April 2026' },
  { id: '4', title: 'Lomba Kebersihan RT', image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?q=80&w=400', date: '01 April 2026' },
  { id: '5', title: 'Pelatihan Kewirausahaan', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=400', date: '28 Maret 2026' },
  { id: '6', title: 'Senam Pagi Bersama', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=400', date: '25 Maret 2026' },
];

export default function GalleryScreen() {
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = Colors[theme];
  const router = useRouter();

  const renderItem = ({ item }: { item: typeof GALLERY_DATA[0] }) => (
    <TouchableOpacity style={[styles.galleryItem, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Image 
        source={item.image} 
        style={styles.galleryImage} 
        contentFit="cover"
        transition={500}
      />
      <View style={styles.imageOverlay}>
        <Text style={styles.imageTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.imageDate}>{item.date}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Galeri Kegiatan</Text>
        <TouchableOpacity style={styles.uploadButton}>
          <Ionicons name="cloud-upload-outline" size={24} color={colors.tint} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={GALLERY_DATA}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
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
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'transparent',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  uploadButton: {
    padding: 8,
  },
  listContent: {
    padding: 24,
    paddingBottom: 40,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  galleryItem: {
    width: COLUMN_WIDTH,
    height: COLUMN_WIDTH * 1.3,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
  },
  galleryImage: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 12,
  },
  imageTitle: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  imageDate: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 10,
  },
});
