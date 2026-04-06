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

const NOTIFICATIONS_DATA = [
  {
    id: '1',
    title: 'Pembayaran Iuran Berhasil',
    desc: 'Terima kasih! Pembayaran iuran keamanan bulan April Anda telah dikonfirmasi oleh bendahara.',
    date: '15 Menit yang lalu',
    type: 'success',
    isRead: false,
    icon: 'checkmark-circle-outline'
  },
  {
    id: '2',
    title: 'Undangan Rapat Forum',
    desc: 'Ketua Karang Taruna mengundang Anda dalam rapat koordinasi rutin di Balai Warga besok malam.',
    date: '2 Jam yang lalu',
    type: 'event',
    isRead: false,
    icon: 'calendar-outline'
  },
  {
    id: '3',
    title: 'Aspirasi Warga Dibalas',
    desc: 'Aspirasi Anda mengenai perbaikan jalan telah mendapatkan tanggapan dari tim pelaksana.',
    date: 'Kemarin',
    type: 'msg',
    isRead: true,
    icon: 'chatbubble-ellipses-outline'
  },
  {
    id: '4',
    title: 'Tagihan Iuran Tersedia',
    desc: 'Iuran Kas Unit untuk periode bulan Mei sudah diterbitkan. Silakan melakukan pengecekan.',
    date: '2 hari yang lalu',
    type: 'finance',
    isRead: true,
    icon: 'wallet-outline'
  }
];

export default function NotificationsScreen() {
  const router = useRouter();
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = Colors[theme];
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container as ViewStyle, { backgroundColor: '#f8fafc' }]}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* 🔙 MINIMALIST HEADER */}
      <View style={[styles.minimalHeader, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity 
          style={styles.backBtn}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={28} color="#1e293b" />
        </TouchableOpacity>
        <Text style={styles.headerTitleText}>Notifikasi</Text>
        <TouchableOpacity style={styles.markReadBtn}>
          <Text style={styles.markReadText}>Baca semua</Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View style={styles.contentBody}>
          {NOTIFICATIONS_DATA.map((notif) => (
            <NotificationItem key={notif.id} notif={notif} />
          ))}
        </View>

        {NOTIFICATIONS_DATA.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="notifications-off-outline" size={60} color="#cbd5e1" />
            <Text style={styles.emptyText}>Belum ada notifikasi baru untuk Anda.</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

function NotificationItem({ notif }: { notif: any }) {
  const typeColors: any = {
    success: '#10b981',
    event: '#3b82f6',
    msg: '#8b5cf6',
    finance: '#f59e0b'
  };

  const iconColor = typeColors[notif.type] || '#1e293b';

  return (
    <TouchableOpacity 
      style={[styles.notifCard, !notif.isRead && styles.unreadCard]}
      activeOpacity={0.7}
    >
      <View style={[styles.iconBox, { backgroundColor: iconColor + '10' }]}>
        <Ionicons name={notif.icon as any} size={24} color={iconColor} />
      </View>
      
      <View style={{ flex: 1 }}>
        <View style={styles.titleRow}>
          <Text style={styles.notifTitle}>{notif.title}</Text>
          {!notif.isRead && <View style={styles.unreadDot} />}
        </View>
        <Text style={styles.notifDesc} numberOfLines={2}>{notif.desc}</Text>
        <Text style={styles.notifDate}>{notif.date}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  minimalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  headerTitleText: {
    fontSize: 18,
    fontWeight: '900',
    color: '#1e293b',
  },
  backBtn: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  markReadBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  markReadText: {
    fontSize: 13,
    color: '#10b981',
    fontWeight: '600',
  },
  contentBody: {
    padding: 16,
  },
  notifCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    alignItems: 'flex-start',
  },
  unreadCard: {
    backgroundColor: '#fff',
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 10,
    elevation: 1,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  notifTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: '#1e293b',
    flex: 1,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10b981',
    marginLeft: 10,
  },
  notifDesc: {
    fontSize: 13,
    color: '#64748b',
    lineHeight: 18,
    marginBottom: 8,
    fontWeight: '400',
  },
  notifDate: {
    fontSize: 11,
    color: '#94a3b8',
    fontWeight: '500',
  },
  emptyState: {
    marginTop: 100,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 16,
    color: '#94a3b8',
    fontSize: 14,
    lineHeight: 22,
  },
});
