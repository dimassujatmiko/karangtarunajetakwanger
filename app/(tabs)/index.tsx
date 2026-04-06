import { SearchBar } from '@/components/SearchBar';
import { Text, View as ThemedView } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Colors from '../../constants/Colors';

const { width } = Dimensions.get('window');

// Color constants for the new design
const THEME_GREEN = '#064e4b'; // Deep teal-green from image
const ACCENT_GREEN = '#10b981';
const ACCENT_RED = '#ef4444';

export default function HomeScreen() {
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = Colors[theme];
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const scrollY = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const heroAnimatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [0, 150], [1, 0], Extrapolation.CLAMP),
    transform: [
      {
        translateY: interpolate(scrollY.value, [0, 200], [0, 50], Extrapolation.CLAMP),
      },
    ],
  }));

  return (
    <View style={[styles.container, { backgroundColor: THEME_GREEN }]}>
      <Animated.ScrollView
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        stickyHeaderIndices={[0]}
        style={{ backgroundColor: THEME_GREEN }}
      >
        {/* 🏛️ MODERN INTEGRATED HEADER */}
        <View style={[styles.stickyHeaderWrapper, { paddingTop: insets.top + 2, paddingBottom: 5 }]}>
          <SearchBar
            onPressNotification={() => { }}
            onSearch={(text) => console.log('Search:', text)}
            placeholder="Cari kegiatan atau berita.."
          />
        </View>

        {/* 🛡️ HERO: ADOPTING NEW DESIGN STYLE */}
        <Animated.View style={[styles.heroSection, heroAnimatedStyle, { paddingTop: 5 }]}>
          <Text style={styles.heroTitle}>KARANGTARUNA,{"\n"}JETAKWANGER!</Text>
          <Text style={styles.heroSubtitle}>Semua administrasi dan informasi karangtaruna jetakwanger.</Text>

          <TouchableOpacity
            style={styles.heroExploreBtn}
            onPress={() => router.push('/gallery')}
          >
            <Text style={styles.heroExploreText}>Eksplorasi</Text>
          </TouchableOpacity>
        </Animated.View>

        <View style={[styles.mainContentWrapper, { backgroundColor: '#f8fafc' }]}>
          <ThemedView style={[styles.mainContent, { backgroundColor: '#f8fafc' }]}>

            {/* 💳 WALLET CARD: ADOPTING DESIGN */}
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => router.push('/community/finance')}
              style={styles.newWalletCard}
            >
              <View style={styles.walletTop}>
                <View style={styles.walletTitleRow}>
                  <View style={[styles.walletIconBox, { backgroundColor: ACCENT_GREEN + '20' }]}>
                    <Ionicons name="wallet-sharp" size={20} color={ACCENT_GREEN} />
                  </View>
                  <Text style={styles.walletLabel}>Saldo Kas Unit</Text>
                </View>
                <Text style={styles.walletAmount}>Rp 12.450.000</Text>
              </View>

              <View style={styles.newWalletDivider} />

              <View style={styles.walletStatsGrid}>
                <View style={styles.walletStatItem}>
                  <View style={styles.statLabelRow}>
                    <Ionicons name="arrow-up-circle" size={16} color={ACCENT_GREEN} />
                    <Text style={styles.statMiniLabel}>Pemasukan</Text>
                  </View>
                  <Text style={styles.statValuePositive}>+ Rp 1.5jt</Text>
                </View>

                <View style={styles.walletStatItem}>
                  <View style={styles.statLabelRow}>
                    <Ionicons name="arrow-down-circle" size={16} color={ACCENT_RED} />
                    <Text style={styles.statMiniLabel}>Pengeluaran</Text>
                  </View>
                  <Text style={styles.statValueNegative}>- Rp 450rb</Text>
                </View>
              </View>
            </TouchableOpacity>

            {/* 📱 CATEGORY GRID: ADOPTING DESIGN */}
            <View style={styles.sectionHeadingRow}>
              <Text style={styles.newSectionTitle}>Kategori Layanan</Text>
              <TouchableOpacity onPress={() => router.push('/services')}>
                <Text style={styles.seeAllText}>Lihat semua &gt;</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.newCategoryGrid}>
              <NewCategoryCard
                icon="wallet-outline"
                label="Iuran"
                iconColor="#10b981"
                onPress={() => router.push('/finance/dues')}
              />
              <NewCategoryCard
                icon="document-text-outline"
                label="Proposal RAB"
                iconColor="#3b82f6"
                onPress={() => router.push('/finance/rab')}
              />
              <NewCategoryCard
                icon="people-outline"
                label="Data Warga"
                iconColor="#a855f7"
                onPress={() => router.push('/community/members')}
              />
              <NewCategoryCard
                icon="megaphone-outline"
                label="Voting & Polling"
                iconColor="#f59e0b"
                onPress={() => router.push('/community/voting')}
              />
              <NewCategoryCard
                icon="git-branch-outline"
                label="Struktur"
                iconColor="#ef4444"
                onPress={() => router.push('/community/structure')}
              />
              <NewCategoryCard
                icon="grid-outline"
                label="Layanan"
                iconColor="#06b6d4"
                onPress={() => router.push('/services')}
              />
            </View>

            {/* 📸 POPULAR ACTIVITIES: ADOPTING DESIGN */}
            <View style={[styles.sectionHeadingRow, { marginTop: 10 }]}>
              <Text style={styles.newSectionTitle}>Kegiatan Terpopuler</Text>
              <TouchableOpacity onPress={() => router.push('/gallery')}>
                <Text style={styles.seeAllText}>Lihat semua &gt;</Text>
              </TouchableOpacity>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.popularScroll}>
              <ActivityCard
                title="Baksos Ramadhan 2024"
                image="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=400"
              />
              <ActivityCard
                title="Rapat Kerja Unit 05"
                image="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=400"
              />
            </ScrollView>

            {/* 📢 NEW SECTION: LATEST ANNOUNCEMENTS */}
            <View style={[styles.sectionHeadingRow, { marginTop: 30 }]}>
              <Text style={styles.newSectionTitle}>Pengumuman Terbaru</Text>
            </View>

            <AnnouncementCard
              title="Pembayaran Iuran Keamanan"
              desc="Batas akhir pembayaran iuran bulan April adalah tanggal 25. Mohon segera melunasi."
              date="1 jam yang lalu"
              type="finance"
            />
            <AnnouncementCard
              title="Kerja Bakti Kebersihan Lingkungan"
              desc="Akan diadakan pada hari Minggu besok pukul 07.00 WIB. Titik kumpul di balai warga."
              date="Kemarin"
              type="event"
            />

            <ThemedView style={{ height: 100, backgroundColor: 'transparent' }} />
          </ThemedView>
        </View>
      </Animated.ScrollView>
    </View>
  );
}

function AnnouncementCard({ title, desc, date, type }: { title: string, desc: string, date: string, type: string }) {
  const iconName = type === 'finance' ? 'wallet-outline' : 'calendar-outline';
  const iconColor = type === 'finance' ? '#10b981' : '#3b82f6';

  return (
    <View style={styles.announcementCard}>
      <View style={[styles.announcementIconBox, { backgroundColor: iconColor + '10' }]}>
        <Ionicons name={iconName} size={20} color={iconColor} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.announcementTitle}>{title}</Text>
        <Text style={styles.announcementDesc}>{desc}</Text>
        <Text style={styles.announcementDate}>{date}</Text>
      </View>
    </View>
  );
}

function NewCategoryCard({ icon, label, iconColor, onPress }: { icon: any, label: string, iconColor: string, onPress: () => void }) {
  return (
    <TouchableOpacity
      style={styles.newCatCard}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.newCatIconBox, { backgroundColor: iconColor + '10' }]}>
        <Ionicons name={icon} size={22} color={iconColor} />
      </View>
      <Text style={styles.newCatLabel} numberOfLines={1}>{label}</Text>
      <Ionicons name="chevron-forward" size={14} color="#cbd5e1" />
    </TouchableOpacity>
  );
}

function ActivityCard({ title, image }: { title: string, image: string }) {
  return (
    <TouchableOpacity style={styles.activityCard} activeOpacity={0.8}>
      <Image source={image} style={styles.activityImage} />
      <View style={styles.activityGradient}>
        <Text style={styles.activityTitle}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingTop: 0 },
  stickyHeaderWrapper: {
    paddingHorizontal: 20,
    backgroundColor: THEME_GREEN,
    zIndex: 100,
  },
  heroSection: {
    paddingHorizontal: 25,
    paddingTop: 5,
    paddingBottom: 50,
    backgroundColor: THEME_GREEN,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#fff',
    lineHeight: 40,
    letterSpacing: -0.5,
  },
  heroSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 12,
    lineHeight: 22,
    maxWidth: '85%',
    fontWeight: '400', // Non-bold
  },
  heroExploreBtn: {
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 14,
    alignSelf: 'flex-start',
    marginTop: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  heroExploreText: {
    color: THEME_GREEN,
    fontWeight: '900',
    fontSize: 15,
  },
  mainContentWrapper: {
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    marginTop: -30,
    minHeight: 1000,
    overflow: 'hidden',
  },
  mainContent: {
    padding: 22,
    paddingTop: 30,
  },
  newWalletCard: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 5,
    marginBottom: 30,
  },
  walletTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  walletTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  walletIconBox: {
    padding: 8,
    borderRadius: 10,
    marginRight: 10,
  },
  walletLabel: {
    fontSize: 14,
    fontWeight: '500', // Adjusted to non-bold
    color: '#64748b',
  },
  walletAmount: {
    fontSize: 20,
    fontWeight: '900', // Title remains bold
    color: '#1e293b',
  },
  newWalletDivider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginBottom: 16,
  },
  walletStatsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  walletStatItem: {
    flex: 1,
  },
  statLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  statMiniLabel: {
    fontSize: 12,
    color: '#94a3b8',
    marginLeft: 6,
    fontWeight: '500', // Non-bold
  },
  statValuePositive: {
    fontSize: 15,
    fontWeight: '800', // Value as title/focus is bold
    color: ACCENT_GREEN,
    marginLeft: 22,
  },
  statValueNegative: {
    fontSize: 15,
    fontWeight: '800', // Value as title/focus is bold
    color: ACCENT_RED,
    marginLeft: 22,
  },
  sectionHeadingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  newSectionTitle: {
    fontSize: 18,
    fontWeight: '900', // Title is bold
    color: '#1e293b',
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: '500', // Reverted to non-bold
    color: ACCENT_GREEN,
  },
  newCategoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  newCatCard: {
    width: (width - 60) / 2,
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 12,
    paddingRight: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  newCatIconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  newCatLabel: {
    flex: 1,
    fontSize: 13,
    fontWeight: '500', // Reverted to non-bold
    color: '#334155',
  },
  popularScroll: {
    marginHorizontal: -22,
    paddingLeft: 22,
  },
  activityCard: {
    width: width * 0.7,
    height: 160,
    borderRadius: 24,
    marginRight: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  activityImage: {
    width: '100%',
    height: '100%',
  },
  activityGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    padding: 16,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  activityTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '800',
  },
  announcementCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  announcementIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  announcementTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#1e293b',
    marginBottom: 4,
  },
  announcementDesc: {
    fontSize: 12,
    color: '#64748b',
    lineHeight: 18,
    marginBottom: 8,
    fontWeight: '400',
  },
  announcementDate: {
    fontSize: 10,
    color: '#94a3b8',
    fontWeight: '500',
  },
});
