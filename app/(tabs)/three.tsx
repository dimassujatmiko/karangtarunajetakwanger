import React from 'react';
import {
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  View as DefaultView
} from 'react-native';
import { Text, View } from '@/components/Themed';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../constants/Colors';
import { Image } from 'expo-image';
import { useAppStore } from '../../src/store/useAppStore';
import { signOut } from 'firebase/auth';
import { auth } from '../../src/config/firebase';
import { useRouter } from 'expo-router';

import { useColorScheme } from '@/components/useColorScheme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = Colors[theme];
  const router = useRouter();
  const { userRole } = useAppStore();
  const user = auth.currentUser;
  const insets = useSafeAreaInsets();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      // Auth listener in _layout.tsx will handle redirection
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const isGuest = !user;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <DefaultView style={{ height: insets.top, backgroundColor: colors.background }} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Profile Header */}
        <View style={styles.header}>
          <Image 
            source={isGuest ? "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100" : "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200"} 
            style={[styles.avatar, { borderColor: colors.card }]} 
          />
          <Text style={[styles.userName, { color: colors.text }]}>{isGuest ? 'Tamu Karang Taruna' : 'Dimas Ardyanto'}</Text>
          <View style={[styles.roleBadge, { backgroundColor: colors.tint + '20' }]}>
            <Text style={[styles.roleText, { color: colors.tint }]}>{userRole.toUpperCase()}</Text>
          </View>
        </View>

        {/* Stats Row */}
        {!isGuest && (
          <View style={[styles.statsRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.text }]}>12</Text>
              <Text style={[styles.statLabel, { color: colors.tabIconDefault }]}>Kegiatan</Text>
            </View>
            <View style={[styles.statItem, styles.statDivider, { borderColor: colors.border }]}>
              <Text style={[styles.statValue, { color: colors.text }]}>8</Text>
              <Text style={[styles.statLabel, { color: colors.tabIconDefault }]}>Iuran</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.text }]}>4</Text>
              <Text style={[styles.statLabel, { color: colors.tabIconDefault }]}>Aspirasi</Text>
            </View>
          </View>
        )}

        {/* Menu Sections */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>{isGuest ? 'Pusat Bantuan' : 'Akun Saya'}</Text>
          {isGuest ? (
            <>
              <MenuLink icon="help-circle-outline" label="Bantuan" />
              <MenuLink icon="information-circle-outline" label="Tentang Karang Taruna" />
            </>
          ) : (
            <>
              <MenuLink icon="person-outline" label="Ubah Profil" />
              <MenuLink icon="shield-checkmark-outline" label="Keamanan" />
              <MenuLink icon="notifications-outline" label="Notifikasi" />
            </>
          )}
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Aplikasi</Text>
          <MenuLink icon="qr-code-outline" label="Kartu Anggota Digital" />
          <MenuLink icon="people-outline" label="Direktori Pengurus" />
          {userRole === 'admin' && (
            <TouchableOpacity 
              style={[styles.adminAccessCard, { backgroundColor: colors.secondary + '10', borderColor: colors.secondary + '30' }]}
              onPress={() => router.push('/admin' as any)}
              activeOpacity={0.7}
            >
              <View style={[styles.adminIconContainer, { backgroundColor: colors.secondary }]}>
                <Ionicons name="shield-checkmark" size={24} color="#fff" />
              </View>
              <View style={styles.adminTextContainer}>
                <Text style={[styles.adminTitle, { color: colors.secondary }]}>Panel Administrasi</Text>
                <Text style={styles.adminSubtitle}>Kelola anggota, berita, dan kas organisasi</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.secondary} />
            </TouchableOpacity>
          )}
        </View>

        {isGuest ? (
          <TouchableOpacity 
            style={[styles.logoutButton, { backgroundColor: colors.tint + '15' }]} 
            onPress={() => router.push('/auth/login')}
          >
            <Ionicons name="log-in-outline" size={20} color={colors.tint} />
            <Text style={[styles.logoutText, { color: colors.tint }]}>Masuk Sekarang</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={[styles.logoutButton, { backgroundColor: theme === 'dark' ? '#ef444420' : '#fee2e2' }]} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={20} color="#ef4444" />
            <Text style={styles.logoutText}>Keluar Sesi</Text>
          </TouchableOpacity>
        )}

        <Text style={[styles.versionText, { color: colors.tabIconDefault }]}>Versi Aplikasi 1.0.0 (SDK 54)</Text>
      </ScrollView>
    </View>
  );
}

function MenuLink({ icon, label, color, onPress }: { icon: any, label: string, color?: string, onPress?: () => void }) {
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = Colors[theme];
  return (
    <TouchableOpacity 
      style={[styles.menuLink, { borderBottomColor: colors.border }]}
      onPress={onPress}
      activeOpacity={0.6}
    >
      <View style={styles.menuLeft}>
        <Ionicons name={icon} size={22} color={color || colors.text} />
        <Text style={[styles.menuLabel, { color: colors.text }, color ? { color, fontWeight: '700' } : {}]}>{label}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.tabIconDefault} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
    backgroundColor: 'transparent',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
    borderWidth: 4,
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  roleBadge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  roleText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderRadius: 20,
    padding: 20,
    marginBottom: 32,
    borderWidth: 1,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  statDivider: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
    marginTop: 4,
  },
  section: {
    marginBottom: 32,
    backgroundColor: 'transparent',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 16,
    marginLeft: 4,
  },
  menuLink: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  menuLabel: {
    fontSize: 16,
    marginLeft: 12,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    marginBottom: 24,
  },
  logoutText: {
    color: '#ef4444',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  versionText: {
    textAlign: 'center',
    fontSize: 12,
    marginBottom: 20,
  },
  adminAccessCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    marginTop: 8,
    marginBottom: 20,
  },
  adminIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  adminTextContainer: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  adminTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  adminSubtitle: {
    fontSize: 12,
    color: '#64748b',
  },
});
