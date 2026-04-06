import { SearchBar } from '@/components/SearchBar';
import { Text, View } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ViewStyle,
  TextStyle
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Colors from '@/constants/Colors';

const { width } = Dimensions.get('window');

const ALL_SERVICES = [
  {
    category: 'Keuangan',
    items: [
      { id: '1', label: 'Manajemen Iuran', icon: 'wallet-outline', color: '#10b981', path: '/finance/dues' },
      { id: '2', label: 'Proposal RAB', icon: 'document-text-outline', color: '#3b82f6', path: '/finance/rab' },
      { id: '3', label: 'Laporan Kas', icon: 'analytics-outline', color: '#8b5cf6', path: '/finance/reports' },
    ]
  },
  {
    category: 'Informasi & Data',
    items: [
      { id: '4', label: 'Data Warga', icon: 'people-outline', color: '#a855f7', path: '/community/members' },
      { id: '5', label: 'Struktur Organisasi', icon: 'git-branch-outline', color: '#ef4444', path: '/community/structure' },
      { id: '6', label: 'Galeri Kegiatan', icon: 'images-outline', color: '#f59e0b', path: '/gallery' },
    ]
  },
  {
    category: 'Interaksi Warga',
    items: [
      { id: '7', label: 'Ruang Diskusi', icon: 'chatbubbles-outline', color: '#06b6d4', path: '/community/forum' },
      { id: '8', label: 'Voting & Polling', icon: 'megaphone-outline', color: '#f43f5e', path: '/community/voting' },
      { id: '9', label: 'Bantuan (HelpDesk)', icon: 'help-buoy-outline', color: '#64748b', path: '/community/help' },
    ]
  }
];

export default function ServicesScreen() {
  const router = useRouter();
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = Colors[theme];
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container as ViewStyle, { backgroundColor: '#f8fafc' }]}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* 🔙 MINIMALIST BACK BUTTON ONLY */}
      <View style={[styles.minimalHeader, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity 
          style={styles.backBtn}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={28} color="#1e293b" />
        </TouchableOpacity>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View style={styles.servicesBody}>
          <Text style={styles.pageTitle}>Layanan Karang Taruna</Text>
          <Text style={styles.pageSubtitle}>Pilih layanan administrativ yang Anda butuhkan secara langsung.</Text>

          {ALL_SERVICES.map((cat, idx) => (
            <View key={idx} style={styles.categorySection as ViewStyle}>
              <Text style={styles.categoryTitle as TextStyle}>{cat.category}</Text>
              <View style={styles.grid as ViewStyle}>
                {cat.items.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    style={styles.serviceCard as ViewStyle}
                    onPress={() => router.push(item.path as any)}
                    activeOpacity={0.7}
                  >
                    <View style={[styles.iconBox as ViewStyle, { backgroundColor: item.color + '10' }]}>
                      <Ionicons name={item.icon as any} size={26} color={item.color} />
                    </View>
                    <Text style={styles.serviceLabel as TextStyle}>{item.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  minimalHeader: {
    paddingHorizontal: 15,
    paddingBottom: 10,
    backgroundColor: 'transparent',
  },
  backBtn: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  servicesBody: {
    padding: 22,
    paddingTop: 10,
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: '#1e293b',
    marginBottom: 8,
  },
  pageSubtitle: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '400',
    lineHeight: 22,
    marginBottom: 30,
  },
  categorySection: { marginBottom: 30, backgroundColor: 'transparent' },
  categoryTitle: { fontSize: 18, fontWeight: '800', color: '#1e293b', marginBottom: 15, letterSpacing: -0.2 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', backgroundColor: 'transparent' },
  serviceCard: {
    width: (width - 60) / 3,
    backgroundColor: '#fff',
    borderRadius: 22,
    padding: 12,
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  iconBox: {
    width: 58,
    height: 58,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  serviceLabel: {
    fontSize: 10,
    fontWeight: '500',
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 14,
  },
});
