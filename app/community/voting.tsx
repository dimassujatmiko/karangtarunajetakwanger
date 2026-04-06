import React, { useState } from 'react';
import {
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  ViewStyle,
  TextStyle,
  View, // Standard View
} from 'react-native';
import { Text, View as ThemedView } from '@/components/Themed'; // Themed View as alias
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../constants/Colors';
import { Stack, useRouter } from 'expo-router';
import { useColorScheme } from '@/components/useColorScheme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');
const THEME_GREEN = '#064e4b';
const ACCENT_GREEN = '#10b981';

const POLLS_DATA = [
  {
    id: '1',
    question: 'Warna cat apa yang sebaiknya digunakan untuk Gerbang Utama Balai Warga?',
    totalVotes: 142,
    endsIn: '2 hari lagi',
    status: 'Aktif',
    options: [
      { id: 'a', text: 'Hijau Tosca Karang Taruna', votes: 85 },
      { id: 'b', text: 'Biru Langit Clean', votes: 42 },
      { id: 'c', text: 'Abu-abu Modern', votes: 15 },
    ],
    voted: 'a',
  },
  {
    id: '2',
    question: 'Siapa kandidat favorit Anda untuk Logo Baru Unit 05 Jetakwanger?',
    totalVotes: 210,
    endsIn: '5 jam lagi',
    status: 'Aktif',
    options: [
      { id: 'a', text: 'Karya Ahmad (Minimalist)', votes: 98 },
      { id: 'b', text: 'Karya Budi (Classical)', votes: 112 },
    ],
    voted: null,
  },
  {
    id: '3',
    question: 'Penetapan jadwal kerja bakti bulanan periode Mei.',
    totalVotes: 120,
    endsIn: 'Selesai',
    status: 'Ditutup',
    options: [
      { id: 'a', text: 'Minggu Pertama', votes: 80 },
      { id: 'b', text: 'Minggu Kedua', votes: 40 },
    ],
    voted: 'a',
  },
];

export default function VotingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <ThemedView style={[styles.container as ViewStyle, { backgroundColor: THEME_GREEN }]}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* 🏛️ CUSTOM PREMIUM HEADER */}
      <View style={[styles.customHeader as ViewStyle, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity 
          style={styles.backBtn as ViewStyle}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={26} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitleText as TextStyle}>Pemungutan Suara</Text>
        <TouchableOpacity style={styles.addBtn as ViewStyle}>
          <Ionicons name="stats-chart-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View style={styles.heroSummary as ViewStyle}>
          <Text style={styles.heroTitle as TextStyle}>Suara Warga</Text>
          <Text style={styles.heroSubtitle as TextStyle}>Berikan aspirasi dan pilihan Anda untuk kemajuan lingkungan Jetakwanger.</Text>
        </View>

        <View style={[styles.mainContentWrapper as ViewStyle, { backgroundColor: '#f8fafc' }]}>
          <View style={styles.infoPill as ViewStyle}>
            <Ionicons name="information-circle" size={18} color={THEME_GREEN} />
            <Text style={styles.infoPillText as TextStyle}>Satu warga hanya memiliki hak untuk satu kali suara per sesi.</Text>
          </View>

          {POLLS_DATA.map(poll => (
            <PollCard key={poll.id} poll={poll} />
          ))}
        </View>
      </ScrollView>
    </ThemedView>
  );
}

function PollCard({ poll }: { poll: any }) {
  const isClosed = poll.status === 'Ditutup';

  return (
    <View style={styles.pollCard as ViewStyle}>
      <View style={styles.pollCardHeader as ViewStyle}>
        <View style={[styles.statusBadge as ViewStyle, { backgroundColor: isClosed ? '#f1f5f9' : ACCENT_GREEN + '15' }]}>
          <Text style={[styles.statusBadgeText as TextStyle, { color: isClosed ? '#94a3b8' : ACCENT_GREEN }]}>{poll.status}</Text>
        </View>
        <Text style={styles.endsInText as TextStyle}>{poll.endsIn}</Text>
      </View>

      <Text style={styles.pollQuestion as TextStyle}>{poll.question}</Text>
      
      <View style={styles.optionsContainer as ViewStyle}>
        {poll.options.map((opt: any) => {
          const percentage = Math.round((opt.votes / poll.totalVotes) * 100);
          const isSelected = poll.voted === opt.id;
          
          return (
            <TouchableOpacity 
              key={opt.id} 
              style={[styles.optionItem as ViewStyle, isSelected && styles.optionSelected]}
              activeOpacity={0.7}
              disabled={isClosed}
            >
              <View style={styles.optionInfoLine as ViewStyle}>
                <Text style={[styles.optionText as TextStyle, isSelected && { color: THEME_GREEN, fontWeight: '700' }]}>{opt.text}</Text>
                <Text style={styles.optionPercent as TextStyle}>{percentage}%</Text>
              </View>
              <View style={styles.progressBarWrapper as ViewStyle}>
                <View style={[styles.progressBarFill as ViewStyle, { width: `${percentage}%`, backgroundColor: isSelected ? THEME_GREEN : '#e2e8f0' }]} />
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.pollFooter as ViewStyle}>
        <View style={styles.voteStats as ViewStyle}>
          <Ionicons name="people" size={16} color="#94a3b8" />
          <Text style={styles.voteStatsText as TextStyle}>{poll.totalVotes} Warga berpartisipasi</Text>
        </View>
        {poll.voted && (
          <View style={styles.votedIndicator as ViewStyle}>
            <Ionicons name="checkmark-done-circle" size={18} color={THEME_GREEN} />
            <Text style={styles.votedIndicatorText as TextStyle}>Sudah Memilih</Text>
          </View>
        )}
      </View>
    </View>
  );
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
  mainContentWrapper: { borderTopLeftRadius: 35, borderTopRightRadius: 35, padding: 22, paddingTop: 30, minHeight: 800 },
  infoPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 16,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  infoPillText: { fontSize: 12, color: '#64748b', marginLeft: 10, fontWeight: '500', flex: 1 },
  pollCard: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 20,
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
  pollCardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15, backgroundColor: '#fff' },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  statusBadgeText: { fontSize: 10, fontWeight: '700' },
  endsInText: { fontSize: 11, color: '#94a3b8', fontWeight: '500' },
  pollQuestion: { fontSize: 18, fontWeight: '900', color: '#1e293b', marginBottom: 20, lineHeight: 26, backgroundColor: '#fff' },
  optionsContainer: { marginBottom: 20, backgroundColor: '#fff' },
  optionItem: { marginBottom: 16, backgroundColor: '#fff', borderRadius: 16, padding: 12, borderWidth: 1, borderColor: '#f1f5f9' },
  optionSelected: {
    backgroundColor: '#ecfdf5',
    borderColor: '#10b981',
    borderWidth: 2,
  },
  optionInfoLine: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8, backgroundColor: 'transparent' },
  optionText: { fontSize: 14, color: '#475569', fontWeight: '500' },
  optionPercent: { fontSize: 14, color: '#1e293b', fontWeight: '900' },
  progressBarWrapper: { height: 8, backgroundColor: '#f1f5f9', borderRadius: 4, overflow: 'hidden' },
  progressBarFill: { height: '100%', borderRadius: 4 },
  pollFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    backgroundColor: '#fff',
  },
  voteStats: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff' },
  voteStatsText: { fontSize: 11, color: '#94a3b8', marginLeft: 6, fontWeight: '500' },
  votedIndicator: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff' },
  votedIndicatorText: { fontSize: 11, color: THEME_GREEN, marginLeft: 6, fontWeight: '900' },
});
