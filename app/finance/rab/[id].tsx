import React from 'react';
import {
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  ViewStyle,
  TextStyle,
  ImageStyle
} from 'react-native';
import { Text, View } from '@/components/Themed';
import { Ionicons } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { useRouter, useLocalSearchParams, Stack } from 'expo-router';
import { useColorScheme } from '@/components/useColorScheme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

// Mock Detailed Data
const RAB_DETAILS: Record<string, any> = {
  '1': {
    title: 'Bakti Sosial Ramadhan 2026',
    status: 'Approved',
    date: '15 Apr 2026',
    description: 'Kegiatan bantuan paket sembako untuk 50 kepala keluarga kurang mampu di lingkungan RW 05 sebagai bentuk kepedulian sosial di bulan suci.',
    totalBudget: 5000000,
    totalSpent: 3450000,
    items: [
      { id: 'a1', name: 'Beras Premium 5kg', qty: 50, price: 65000, total: 3250000, spent: 3250000 },
      { id: 'a2', name: 'Minyak Goreng 1L', qty: 50, price: 15000, total: 250000, spent: 200000 },
      { id: 'a3', name: 'Sewa Tenda (2 Unit)', qty: 1, price: 1000000, total: 1000000, spent: 0 },
      { id: 'a4', name: 'Konsumsi Panitia', qty: 25, price: 20000, total: 500000, spent: 0 },
    ]
  },
  '2': {
    title: 'Renovasi Balai Warga',
    status: 'In Progress',
    date: '20 Apr 2026',
    description: 'Perbaikan dinding dan pengecatan ulang balai warga RW 05 agar lebih layak untuk kegiatan masyarakat.',
    totalBudget: 2500000,
    totalSpent: 2450000,
    items: [
      { id: 'b1', name: 'Cat Tembok Putih 5kg', qty: 5, price: 300000, total: 1500000, spent: 1550000 },
      { id: 'b2', name: 'Alat Tukang', qty: 1, price: 500000, total: 500000, spent: 400000 },
      { id: 'b3', name: 'Lampu LED 10W', qty: 10, price: 50000, total: 500000, spent: 500000 },
    ]
  }
};

export default function RABDetailScreen() {
  const { id } = useLocalSearchParams();
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = Colors[theme];
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  const data = RAB_DETAILS[id as string] || RAB_DETAILS['1'];
  const progress = (data.totalSpent / data.totalBudget) * 100;

  return (
    <View style={[styles.container as ViewStyle, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* 🚀 CONSOLIDATED BUDGET HEADER */}
      <LinearGradient
        colors={[colors.hero, colors.secondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.header as ViewStyle, { paddingTop: insets.top + 10 }]}
      >
        <View style={styles.navTop as ViewStyle}>
          <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn as ViewStyle}>
            <Ionicons name="chevron-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle as TextStyle}>Detail Proposal</Text>
          <TouchableOpacity style={styles.headerBtn as ViewStyle}>
            <Ionicons name="share-outline" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.heroSummary as ViewStyle}>
          <View style={styles.statusBadge as ViewStyle}>
            <Text style={styles.statusText as TextStyle}>{data.status}</Text>
          </View>
          <Text style={styles.activityTitle as TextStyle}>{data.title}</Text>
          <Text style={styles.activityDate as TextStyle}>{data.date}</Text>
        </View>

        {/* 📊 INTEGRATED INTEL CARD */}
        <View style={styles.intelCard as ViewStyle}>
          <View style={styles.progressHeader as ViewStyle}>
            <Text style={styles.intelTitle as TextStyle}>Realisasi Dana</Text>
            <Text style={styles.percentageText as TextStyle}>{Math.round(progress)}%</Text>
          </View>
          
          <View style={styles.progressBarBg as ViewStyle}>
            <View style={[styles.progressBarFill as ViewStyle, { width: `${progress}%`, backgroundColor: colors.hero }]} />
          </View>

          <View style={styles.financialRow as ViewStyle}>
            <View style={styles.finCol as ViewStyle}>
              <Text style={styles.finLabel as TextStyle}>Anggaran</Text>
              <Text style={styles.finValue as TextStyle}>Rp {data.totalBudget.toLocaleString('id-ID')}</Text>
            </View>
            <View style={styles.divider as ViewStyle} />
            <View style={styles.finCol as ViewStyle}>
              <Text style={styles.finLabel as TextStyle}>Terpakai</Text>
              <Text style={[styles.finValue as TextStyle, { color: colors.hero }]}>Rp {data.totalSpent.toLocaleString('id-ID')}</Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent as ViewStyle}>
        {/* 📝 DESCRIPTION */}
        <Text style={styles.sectionTitle as TextStyle}>Deskripsi Kegiatan</Text>
        <View style={[styles.contentCard as ViewStyle, { backgroundColor: colors.card }]}>
          <Text style={[styles.descriptionText as TextStyle, { color: colors.text }]}>{data.description}</Text>
        </View>

        {/* 📋 ITEMIZED BREAKDOWN */}
        <Text style={styles.sectionTitle as TextStyle}>Rincian Anggaran</Text>
        <View style={[styles.ledgerCard as ViewStyle, { backgroundColor: colors.card }]}>
          {data.items.map((item: any, index: number) => (
            <View key={item.id} style={[styles.ledgerItem as ViewStyle, index !== 0 && { borderTopWidth: 1, borderTopColor: '#f1f5f9' }]}>
              <View style={styles.itemMain as ViewStyle}>
                <Text style={[styles.itemName as TextStyle, { color: colors.text }]}>{item.name}</Text>
                <Text style={styles.itemSmall as TextStyle}>{item.qty} x Rp {item.price.toLocaleString('id-ID')}</Text>
              </View>
              <View style={styles.itemValues as ViewStyle}>
                <Text style={[styles.itemTotal as TextStyle, { color: colors.text }]}>Rp {item.total.toLocaleString('id-ID')}</Text>
                {item.spent > 0 && <Text style={styles.itemRealized as TextStyle}>Realisasi: Rp {item.spent.toLocaleString('id-ID')}</Text>}
              </View>
            </View>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 22,
    paddingBottom: 25,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  navTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'transparent',
    marginBottom: 15,
  },
  headerBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '900',
  },
  heroSummary: {
    alignItems: 'center',
    backgroundColor: 'transparent',
    marginTop: 5,
    marginBottom: 20,
  },
  statusBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  activityTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 6,
  },
  activityDate: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 13,
    fontWeight: '600',
  },
  scrollContent: { padding: 22, paddingTop: 10 },
  intelCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 26,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 8,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    backgroundColor: 'transparent',
  },
  intelTitle: { fontSize: 13, fontWeight: '800', color: '#64748b' },
  percentageText: { fontSize: 16, fontWeight: '900' },
  progressBarBg: {
    height: 8,
    backgroundColor: '#f1f5f9',
    borderRadius: 4,
    marginBottom: 18,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  financialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  finCol: { flex: 1, alignItems: 'center', backgroundColor: 'transparent' },
  finLabel: { fontSize: 10, color: '#94a3b8', fontWeight: '700', textTransform: 'uppercase', marginBottom: 2 },
  finValue: { fontSize: 14, fontWeight: '900' },
  divider: { width: 1, height: 25, backgroundColor: '#f1f5f9' },
  sectionTitle: { fontSize: 18, fontWeight: '900', marginTop: 24, marginBottom: 16 },
  contentCard: {
    padding: 20,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 10,
    elevation: 2,
  },
  descriptionText: {
    fontSize: 14,
    lineHeight: 22,
  },
  ledgerCard: {
    paddingHorizontal: 20,
    borderRadius: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 12,
    elevation: 3,
  },
  ledgerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 18,
    backgroundColor: 'transparent',
  },
  itemMain: { flex: 1, backgroundColor: 'transparent' },
  itemName: { fontSize: 14, fontWeight: '800', marginBottom: 4 },
  itemSmall: { fontSize: 11, color: '#94a3b8', fontWeight: '600' },
  itemValues: { alignItems: 'flex-end', backgroundColor: 'transparent' },
  itemTotal: { fontSize: 15, fontWeight: '900' },
  itemRealized: { fontSize: 11, color: '#0d9488', fontWeight: '700', marginTop: 4 },
});
