import { Text, View } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { useAppStore } from '@/src/store/useAppStore';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  ViewStyle
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function AdminDashboard() {
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = Colors[theme];
  const router = useRouter();
  const { userRole } = useAppStore();
  const insets = useSafeAreaInsets();

  if (userRole !== 'admin') {
    return (
      <View style={styles.errorContainer as ViewStyle}>
        <Ionicons name="lock-closed" size={80} color="#ef4444" />
        <Text style={styles.errorTitle as TextStyle}>Akses Ditolak</Text>
        <Text style={styles.errorSubtitle as TextStyle}>Maaf, halaman ini hanya dapat diakses oleh Administrator.</Text>
        <TouchableOpacity style={styles.backButton as ViewStyle} onPress={() => router.back()}>
          <Text style={styles.backButtonText as TextStyle}>Kembali ke Profil</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.container as ViewStyle, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* 🛡️ COMPACT NAV HEADER */}
      <LinearGradient
        colors={[colors.hero, colors.secondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.header as ViewStyle, { paddingTop: insets.top + 10, height: 100 }]}
      >
        <View style={styles.headerTop as ViewStyle}>
          <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn as ViewStyle}>
            <Ionicons name="chevron-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle as TextStyle}>Control Panel</Text>
          <TouchableOpacity style={styles.headerBtn as ViewStyle}>
            <Ionicons name="notifications-outline" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent as ViewStyle}
      >
        {/* 🏆 CONSOLIDATED ADMIN HERO - Metrics nested inside for maximum efficiency */}
        <LinearGradient
          colors={[colors.hero, colors.secondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.welcomeHero as ViewStyle}
        >
          <View style={styles.welcomeHeroHeader as ViewStyle}>
            <Text style={styles.welcomeHeroText as TextStyle}>Selamat Bekerja, Pengurus!</Text>
            <Text style={styles.welcomeHeroSubtext as TextStyle}>Update Terakhir: 06 Apr 2026</Text>
          </View>

          <View style={styles.heroMetricsCard as ViewStyle}>
            <MetricItem label="Warga" value="1.2k" color="#0d9488" />
            <MetricItem label="Kas" value="12.4M" color="#0ea5e9" />
            <MetricItem label="Pending" value="8" color="#f59e0b" />
            <MetricItem label="Aspirasi" value="3" color="#ef4444" />
          </View>
        </LinearGradient>

        {/* 🛠️ ENHANCED COMMAND GRID */}
        <Text style={styles.sectionTitle as TextStyle}>Menu Administrasi</Text>
        <View style={styles.gridContainer as ViewStyle}>
          <ControlCard 
            title="Anggota" 
            desc="Daftar & Pengurus" 
            icon="people" 
            color="#0d9488" 
            onPress={() => router.push('/admin/members')}
          />
          <ControlCard 
            title="Iuran" 
            desc="Kelola Penagihan" 
            icon="wallet" 
            color="#f59e0b" 
            onPress={() => router.push('/admin/dues')}
          />
          <ControlCard 
            title="Keuangan" 
            desc="Rekap Kas & Iuran" 
            icon="wallet" 
            color="#8b5cf6" 
            onPress={() => router.push('/admin/finance')}
          />
          <ControlCard title="Agenda" desc="Post Kegiatan Baru" icon="megaphone" color="#0ea5e9" />
          <ControlCard title="Dokumentasi" desc="Upload Galeri Foto" icon="images" color="#ec4899" />
          <ControlCard title="Laporan" desc="Pusat Komunikasi" icon="help-buoy" color="#6366f1" />
        </View>

        {/* 📋 LIVE ACTIVITY FEED */}
        <View style={styles.activitySection as ViewStyle}>
          <View style={styles.sectionHeader as ViewStyle}>
            <Text style={styles.sectionTitle as TextStyle}>Aktivitas Terkini</Text>
            <TouchableOpacity><Text style={{ color: colors.hero, fontWeight: '700' } as TextStyle}>Lihat Semua</Text></TouchableOpacity>
          </View>

          <ActivityItem title="Verifikasi: Budi Santoso" time="2 jam yang lalu" type="pending" icon="person-add-outline" />
          <ActivityItem title="Aspirasi Baru: Jalan Rusak" time="5 jam yang lalu" type="alert" icon="chatbox-outline" />
          <ActivityItem title="Update Kas: Iuran Bulanan" time="Kemarin" type="finance" icon="cash-outline" />
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* ➕ ENHANCED FAB */}
      <TouchableOpacity
        style={[styles.fab as ViewStyle, { backgroundColor: colors.hero }]}
        activeOpacity={0.8}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

function MetricItem({ label, value, color }: { label: string, value: string, color: string }) {
  return (
    <View style={styles.metricItem as ViewStyle}>
      <Text style={[styles.metricValue as TextStyle, { color }]}>{value}</Text>
      <Text style={styles.metricLabel as TextStyle}>{label}</Text>
    </View>
  );
}

function ControlCard({ title, desc, icon, color, onPress }: { title: string, desc: string, icon: any, color: string, onPress?: () => void }) {
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = Colors[theme];
  return (
    <TouchableOpacity 
      style={[styles.controlCard as ViewStyle, { backgroundColor: colors.card }]}
      onPress={onPress}
    >
      <View style={[styles.cardIconBox as ViewStyle, { backgroundColor: color + '15' }]}>
        <Ionicons name={icon} size={24} color={color} />
      </View>
      <View style={styles.cardContent as ViewStyle}>
        <Text style={[styles.cardTitle as TextStyle, { color: colors.text }]}>{title}</Text>
        <Text style={styles.cardDesc as TextStyle}>{desc}</Text>
      </View>
    </TouchableOpacity>
  );
}

function ActivityItem({ title, time, type, icon }: { title: string, time: string, type: string, icon: any }) {
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = Colors[theme];
  return (
    <TouchableOpacity style={[styles.activityItem as ViewStyle, { backgroundColor: colors.card }]}>
      <View style={styles.activityIcon as ViewStyle}>
        <Ionicons name={icon} size={20} color="#64748b" />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.activityTitle as TextStyle, { color: colors.text }]}>{title}</Text>
        <Text style={styles.activityTime as TextStyle}>{time}</Text>
      </View>
      <Ionicons name="chevron-forward" size={14} color="#cbd5e1" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
    paddingHorizontal: 20,
    paddingBottom: 40
    , // Added bottom padding
    justifyContent: 'center',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  headerBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  scrollContent: { padding: 22, paddingTop: 10 },
  welcomeHero: {
    padding: 22,
    borderRadius: 32,
    marginBottom: 10,
    shadowColor: '#134e4a',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 8,
  },
  welcomeHeroHeader: {
    backgroundColor: 'transparent',
    marginBottom: 20,
  },
  welcomeHeroText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 4,
  },
  welcomeHeroSubtext: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
    fontWeight: '600',
  },
  heroMetricsCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 4,
  },
  metricItem: { alignItems: 'center', backgroundColor: 'transparent' },
  metricValue: { fontSize: 16, fontWeight: '900' },
  metricLabel: { fontSize: 10, color: '#64748b', marginTop: 3, fontWeight: '700' },
  sectionTitle: { fontSize: 18, fontWeight: '900', marginTop: 24, marginBottom: 16 },
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  controlCard: {
    width: '48%',
    padding: 16,
    borderRadius: 26,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  cardIconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: { marginLeft: 12, flex: 1, backgroundColor: 'transparent' },
  cardTitle: { fontSize: 13, fontWeight: 'bold' },
  cardDesc: { fontSize: 10, color: '#64748b', marginTop: 3, fontWeight: '500' },
  activitySection: { marginTop: 10 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'transparent',
    marginBottom: 4,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 22,
    marginBottom: 10,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  activityTitle: { fontSize: 13, fontWeight: '700' },
  activityTime: { fontSize: 11, color: '#94a3b8', marginTop: 3 },
  fab: {
    position: 'absolute',
    bottom: 35,
    right: 22,
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 10,
  },
  errorContainer: { flex: 1, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', padding: 40 },
  errorTitle: { fontSize: 24, fontWeight: 'bold', color: '#1e293b', marginTop: 24, marginBottom: 12 },
  errorSubtitle: { fontSize: 16, color: '#64748b', textAlign: 'center', marginBottom: 32, lineHeight: 24 },
  backButton: { backgroundColor: '#134e4a', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 },
  backButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});
