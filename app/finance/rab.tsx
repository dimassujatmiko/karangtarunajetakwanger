import React, { useState } from 'react';
import {
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  LayoutAnimation,
  Platform,
  UIManager,
  ViewStyle,
  TextStyle,
  View, // Standard View
} from 'react-native';
import { Text, View as ThemedView } from '@/components/Themed';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../constants/Colors';
import { Stack, useRouter } from 'expo-router';
import { useColorScheme } from '@/components/useColorScheme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');
const THEME_GREEN = '#064e4b';
const ACCENT_GREEN = '#10b981';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const RAB_DATA = [
  { 
    id: '1', 
    title: 'Bakti Sosial Ramadhan 2026', 
    date: '12 April 2026',
    budget: 5000000, 
    spent: 3500000, 
    status: 'Approved',
    items: [
      { name: 'Sembako 50 Paket', budget: 3500000, spent: 3450000 },
      { name: 'Sewa Tenda & Kursi', budget: 1000000, spent: 0 },
      { name: 'Konsumsi Panitia', budget: 500000, spent: 50000 },
    ]
  },
  { 
    id: '2', 
    title: 'Renovasi Balai Warga', 
    date: '20 Mei 2026',
    budget: 15000000, 
    spent: 2450000, 
    status: 'Pending',
    items: [
      { name: 'Cat Tembok 5 Galon', budget: 1500000, spent: 1550000 },
      { name: 'Alat Tukang', budget: 500000, spent: 400000 },
      { name: 'Lampu Penerangan', budget: 500000, spent: 500000 },
      { name: 'Semen & Pasir', budget: 5000000, spent: 0 },
      { name: 'Upah Tukang', budget: 7500000, spent: 0 },
    ]
  },
  { 
    id: '3', 
    title: 'Pengadaan Inventaris', 
    date: '05 Juni 2026',
    budget: 2500000, 
    spent: 0, 
    status: 'Draft',
    items: [
      { name: 'Sound System Portable', budget: 1500000, spent: 0 },
      { name: 'Meja Rapat', budget: 1000000, spent: 0 },
    ]
  },
];

export default function RABScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <ThemedView style={[styles.container as ViewStyle, { backgroundColor: THEME_GREEN }]}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* 🏛️ CUSTOM HEADER */}
      <View style={[styles.customHeader as ViewStyle, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity 
          style={styles.backBtn as ViewStyle}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={26} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitleText as TextStyle}>Manajemen Anggaran</Text>
        <TouchableOpacity style={styles.addBtn as ViewStyle}>
          <Ionicons name="add-circle-outline" size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View style={styles.heroSummary as ViewStyle}>
          <Text style={styles.heroTitle as TextStyle}>Proposal RAB</Text>
          <Text style={styles.heroSubtitle as TextStyle}>Pantau transparansi alokasi dana dan realisasi pengeluaran organisasi.</Text>
        </View>

        <View style={[styles.mainContentWrapper as ViewStyle, { backgroundColor: '#f8fafc' }]}>
          {RAB_DATA.map(rab => (
            <RABAccordionItem 
              key={rab.id} 
              rab={rab} 
              isExpanded={expandedId === rab.id}
              onToggle={() => toggleExpand(rab.id)}
            />
          ))}
        </View>
      </ScrollView>
    </ThemedView>
  );
}

function RABAccordionItem({ rab, isExpanded, onToggle }: { rab: any, isExpanded: boolean, onToggle: () => void }) {
  const percentage = Math.round((rab.spent / rab.budget) * 100);

  return (
    <View style={styles.rabCard as ViewStyle}>
      <TouchableOpacity 
        activeOpacity={0.9} 
        onPress={onToggle}
        style={styles.cardHeader as ViewStyle}
      >
        <View style={styles.headerTopRow as ViewStyle}>
          <View style={[styles.statusBadge as ViewStyle, { backgroundColor: getStatusColor(rab.status) + '15' }]}>
            <Text style={[styles.statusText as TextStyle, { color: getStatusColor(rab.status) }]}>{rab.status}</Text>
          </View>
          <Text style={styles.dateText as TextStyle}>{rab.date}</Text>
        </View>

        <Text style={styles.cardTitle as TextStyle}>{rab.title}</Text>
        
        <View style={styles.amountSummary as ViewStyle}>
          <View style={styles.amountCol as ViewStyle}>
            <Text style={styles.amountLabel as TextStyle}>Total Anggaran</Text>
            <Text style={styles.amountValue as TextStyle}>Rp {rab.budget.toLocaleString('id-ID')}</Text>
          </View>
          <View style={styles.iconCircle as ViewStyle}>
            <Ionicons name={isExpanded ? "chevron-up" : "chevron-down"} size={20} color="#64748b" />
          </View>
        </View>

        {/* Progress Bar (mini) */}
        {!isExpanded && (
          <View style={styles.miniProgressContainer as ViewStyle}>
            <View style={[styles.progressBarBg as ViewStyle, { height: 6, backgroundColor: '#f1f5f9' }]}>
              <View style={[styles.progressBarFill as ViewStyle, { width: `${percentage}%`, backgroundColor: ACCENT_GREEN }]} />
            </View>
          </View>
        )}
      </TouchableOpacity>

      {isExpanded && (
        <View style={styles.expandedContent as ViewStyle}>
          <View style={styles.divider as ViewStyle} />
          
          <View style={styles.fullProgressSection as ViewStyle}>
            <View style={styles.progressTextRow as ViewStyle}>
              <Text style={styles.progressLabel as TextStyle}>Realisasi Dana</Text>
              <Text style={styles.progressValue as TextStyle}>{percentage}%</Text>
            </View>
            <View style={styles.progressBarBg as ViewStyle}>
              <View style={[styles.progressBarFill as ViewStyle, { width: `${percentage}%`, backgroundColor: ACCENT_GREEN }]} />
            </View>
            <View style={styles.spentRow as ViewStyle}>
              <Text style={styles.spentLabel as TextStyle}>Dana Terpakai: <Text style={styles.spentValue as TextStyle}>Rp {rab.spent.toLocaleString('id-ID')}</Text></Text>
            </View>
          </View>

          <View style={styles.itemsList as ViewStyle}>
            <Text style={styles.itemsHeadline as TextStyle}>Rincian Item Biaya</Text>
            {rab.items.map((item: any, i: number) => (
              <View key={i} style={styles.itemRow as ViewStyle}>
                <View style={styles.itemBullet as ViewStyle} />
                <View style={{ flex: 1, backgroundColor: 'transparent' }}>
                  <Text style={styles.itemName as TextStyle}>{item.name}</Text>
                  <Text style={styles.itemSub as TextStyle}>Target: Rp {item.budget.toLocaleString('id-ID')}</Text>
                </View>
                <Text style={styles.itemActual as TextStyle}>Rp {item.spent.toLocaleString('id-ID')}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity style={styles.downloadBtn as ViewStyle}>
            <Ionicons name="document-text-outline" size={18} color="#fff" />
            <Text style={styles.downloadText as TextStyle}>Unduh Laporan PDF</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

function getStatusColor(status: string) {
  switch (status) {
    case 'Approved': return '#10b981';
    case 'Pending': return '#f59e0b';
    case 'Draft': return '#64748b';
    default: return '#64748b';
  }
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  customHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 15,
  },
  backBtn: { width: 44, height: 44, justifyContent: 'center' },
  headerTitleText: { color: '#fff', fontSize: 18, fontWeight: '900' },
  addBtn: { width: 44, height: 44, justifyContent: 'center', alignItems: 'flex-end' },
  heroSummary: { paddingHorizontal: 25, paddingBottom: 40 },
  heroTitle: { fontSize: 28, fontWeight: '900', color: '#fff', marginBottom: 8 },
  heroSubtitle: { fontSize: 14, color: 'rgba(255,255,255,0.6)', fontWeight: '400', lineHeight: 22 },
  mainContentWrapper: { borderTopLeftRadius: 35, borderTopRightRadius: 35, padding: 22, paddingTop: 30, minHeight: 1000 },
  rabCard: {
    backgroundColor: '#fff',
    borderRadius: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
    overflow: 'hidden',
  },
  cardHeader: { padding: 20, backgroundColor: '#fff' },
  headerTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15, backgroundColor: '#fff' },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  statusText: { fontSize: 10, fontWeight: '800' },
  dateText: { fontSize: 11, color: '#94a3b8', fontWeight: '500' },
  cardTitle: { fontSize: 18, fontWeight: '900', color: '#1e293b', marginBottom: 15, backgroundColor: '#fff' },
  amountSummary: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', backgroundColor: '#fff' },
  amountCol: { backgroundColor: '#fff' },
  amountLabel: { fontSize: 11, color: '#64748b', fontWeight: '400', marginBottom: 4 },
  amountValue: { fontSize: 17, fontWeight: '900', color: '#1e293b' },
  iconCircle: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#f8fafc', justifyContent: 'center', alignItems: 'center' },
  miniProgressContainer: { marginTop: 18, backgroundColor: '#fff' },
  progressBarBg: { height: 10, backgroundColor: '#f1f5f9', borderRadius: 5, overflow: 'hidden' },
  progressBarFill: { height: '100%', borderRadius: 5 },
  expandedContent: { padding: 20, paddingTop: 0, backgroundColor: '#fff' },
  divider: { height: 1, backgroundColor: '#f1f5f9', marginBottom: 20 },
  fullProgressSection: { marginBottom: 30, backgroundColor: '#fff' },
  progressTextRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8, backgroundColor: '#fff' },
  progressLabel: { fontSize: 12, color: '#64748b', fontWeight: '500' },
  progressValue: { fontSize: 12, fontWeight: '900', color: THEME_GREEN },
  spentRow: { marginTop: 10, backgroundColor: '#fff' },
  spentLabel: { fontSize: 12, color: '#94a3b8', fontWeight: '400' },
  spentValue: { color: ACCENT_GREEN, fontWeight: '900' },
  itemsList: { marginBottom: 30, backgroundColor: '#fff' },
  itemsHeadline: { fontSize: 14, fontWeight: '900', color: '#1e293b', marginBottom: 18 },
  itemRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 15, backgroundColor: '#fff' },
  itemBullet: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#cbd5e1', marginRight: 12 },
  itemName: { fontSize: 13, color: '#334155', fontWeight: '900' },
  itemSub: { fontSize: 11, color: '#94a3b8', fontWeight: '400', marginTop: 2 },
  itemActual: { fontSize: 13, fontWeight: '900', color: '#1e293b' },
  downloadBtn: { backgroundColor: THEME_GREEN, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 14, borderRadius: 16 },
  downloadText: { color: '#fff', fontSize: 14, fontWeight: '900', marginLeft: 10 },
});
