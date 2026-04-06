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
import { Stack, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');
const THEME_GREEN = '#075e54'; // WhatsApp Dark Green
const WA_GREEN = '#25d366';    // WhatsApp Light Green
const WA_BLUE = '#34b7f1';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const POLLS_DATA = [
  {
    id: '1',
    question: 'Warna cat apa yang sebaiknya digunakan untuk Gerbang Utama Balai Warga?',
    totalVotes: 142,
    endsIn: '2 hari lagi',
    status: 'Aktif',
    options: [
      { id: 'a', text: 'Hijau Tosca Karang Taruna', votes: 85, voters: ['JD', 'AS', 'MT'] },
      { id: 'b', text: 'Biru Langit Clean', votes: 42, voters: ['RK'] },
      { id: 'c', text: 'Abu-abu Modern', votes: 15, voters: [] },
    ],
    voted: 'a',
  },
  {
    id: '2',
    question: 'Kandidat favorit untuk Logo Baru Unit 05 Jetakwanger?',
    totalVotes: 210,
    endsIn: '5 jam lagi',
    status: 'Aktif',
    options: [
      { id: 'a', text: 'Karya Ahmad (Minimalist)', votes: 98, voters: ['L', 'B'] },
      { id: 'b', text: 'Karya Budi (Classical)', votes: 112, voters: ['K', 'S', 'P'] },
    ],
    voted: null,
  },
  {
    id: '3',
    question: 'Siapa nama Maskot Unit 05 Jetakwanger?',
    totalVotes: 50,
    endsIn: 'Selesai',
    status: 'Ditutup',
    options: [
      { id: 'a', text: 'Si Bagus', votes: 35, voters: ['A','M'] },
      { id: 'b', text: 'Si Jago', votes: 15, voters: ['W'] },
    ],
    voted: 'a',
  },
];

export default function VotingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [expandedId, setExpandedId] = useState<string | null>(POLLS_DATA[0].id);

  const toggleExpand = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <ThemedView style={[styles.container as ViewStyle, { backgroundColor: '#f0f2f5' }]}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* 🏛️ WHATSAPP STYLE HEADER */}
      <View style={[styles.waHeader as ViewStyle, { paddingTop: insets.top + 10 }]}>
        <View style={styles.waHeaderTop as ViewStyle}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.waHeaderTitle as TextStyle}>Pemungutan Suara</Text>
          <Ionicons name="ellipsis-vertical" size={20} color="#fff" />
        </View>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View style={styles.contentBody}>
          {POLLS_DATA.map(poll => (
            <WAPollAccordionItem 
              key={poll.id} 
              poll={poll} 
              isExpanded={expandedId === poll.id}
              onToggle={() => toggleExpand(poll.id)}
            />
          ))}

          <View style={styles.integrityBadge}>
            <Ionicons name="shield-checkmark" size={16} color="#667781" />
            <Text style={styles.integrityText}>Terakhir diperbarui: Hari ini, 17:00</Text>
          </View>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

function WAPollAccordionItem({ poll, isExpanded, onToggle }: { poll: any, isExpanded: boolean, onToggle: () => void }) {
  const isClosed = poll.status === 'Ditutup';

  return (
    <View style={styles.waPollCard as ViewStyle}>
      <TouchableOpacity 
        activeOpacity={0.9} 
        onPress={onToggle}
        style={styles.waPollHeaderArea as ViewStyle}
      >
        <View style={styles.waPollHeader as ViewStyle}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons name="stats-chart" size={16} color={isClosed ? '#667781' : WA_BLUE} />
            <Text style={[styles.waTypeLabel as TextStyle, isClosed && { color: '#667781' }]}>
              {isClosed ? 'Polling Selesai' : 'Polling Aktif'}
            </Text>
            <View style={styles.waDot as ViewStyle} />
            <Text style={styles.waEndsText as TextStyle}>{poll.endsIn}</Text>
          </View>
          <Ionicons name={isExpanded ? "chevron-up" : "chevron-down"} size={18} color="#667781" />
        </View>

        <Text style={styles.waQuestionText as TextStyle}>{poll.question}</Text>
        
        {!isExpanded && (
          <Text style={styles.waSummaryText as TextStyle}>{poll.totalVotes} Suara telah masuk</Text>
        )}
      </TouchableOpacity>

      {isExpanded && (
        <View style={styles.expandedOptions as ViewStyle}>
          <View style={styles.waOptionsList as ViewStyle}>
            {poll.options.map((opt: any) => (
              <WAOption key={opt.id} option={opt} total={poll.totalVotes} isSelected={poll.voted === opt.id} isDisabled={isClosed} />
            ))}
          </View>

          <TouchableOpacity style={styles.waViewVotesBtn as ViewStyle}>
            <Text style={styles.waViewVotesText as TextStyle}>Lihat rincian pemilih ({poll.totalVotes})</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

function WAOption({ option, total, isSelected, isDisabled }: { option: any, total: number, isSelected: boolean, isDisabled: boolean }) {
  const percentage = Math.round((option.votes / total) * 100);

  return (
    <TouchableOpacity 
      activeOpacity={isDisabled ? 1 : 0.7} 
      style={[styles.waOptionItem]}
      disabled={isDisabled}
    >
      <View style={styles.waOptionLeft as ViewStyle}>
        <View style={[styles.waCircle as ViewStyle, isSelected && styles.waCircleSelected]}>
          {isSelected && <Ionicons name="checkmark" size={14} color="#fff" />}
        </View>
      </View>
      
      <View style={styles.waOptionRight as ViewStyle}>
        <Text style={styles.waOptionText as TextStyle}>{option.text}</Text>
        
        <View style={styles.waProgressContainer as ViewStyle}>
          <View style={styles.waProgressBg as ViewStyle}>
            <View style={[styles.waProgressFill as ViewStyle, { width: `${percentage}%`, backgroundColor: isSelected ? WA_GREEN : '#e9edef' }]} />
          </View>
          <Text style={styles.waPercentText as TextStyle}>{option.votes}</Text>
        </View>

        {option.voters.length > 0 && (
          <View style={styles.voterAvatars as ViewStyle}>
            {option.voters.slice(0, 3).map((v: string, i: number) => (
              <View key={i} style={[styles.voterDot as ViewStyle, { backgroundColor: ['#ff9b9b', '#9bafff', '#9bff9b'][i % 3], marginLeft: i === 0 ? 0 : -6 }]}>
                <Text style={styles.voterInitial as TextStyle}>{v[0]}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  waHeader: {
    backgroundColor: THEME_GREEN,
    paddingHorizontal: 15,
    paddingBottom: 15,
  },
  waHeaderTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  waHeaderTitle: {
    flex: 1,
    marginLeft: 20,
    fontSize: 18,
    fontWeight: '800',
    color: '#fff',
  },
  contentBody: { padding: 15 },
  waPollCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#e9edef',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
    overflow: 'hidden',
  },
  waPollHeaderArea: { padding: 15 },
  waPollHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  waTypeLabel: { fontSize: 12, color: WA_BLUE, fontWeight: '700', marginLeft: 8 },
  waDot: { width: 3, height: 3, borderRadius: 1.5, backgroundColor: '#667781', marginHorizontal: 8 },
  waEndsText: { fontSize: 12, color: '#667781', fontWeight: '500' },
  waQuestionText: { fontSize: 17, fontWeight: '900', color: '#111b21', marginBottom: 8, lineHeight: 24 },
  waSummaryText: { fontSize: 13, color: '#667781', fontWeight: '500' },
  expandedOptions: { padding: 15, paddingTop: 0 },
  waOptionsList: { marginBottom: 10 },
  waOptionItem: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  waOptionLeft: { width: 34, alignItems: 'flex-start', paddingTop: 4 },
  waCircle: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#adb5bd', justifyContent: 'center', alignItems: 'center' },
  waCircleSelected: { backgroundColor: WA_GREEN, borderColor: WA_GREEN },
  waOptionRight: { flex: 1 },
  waOptionText: { fontSize: 15, color: '#111b21', fontWeight: '500', marginBottom: 6 },
  waProgressContainer: { flexDirection: 'row', alignItems: 'center' },
  waProgressBg: { flex: 1, height: 10, backgroundColor: '#f0f2f5', borderRadius: 5, overflow: 'hidden', marginRight: 10 },
  waProgressFill: { height: '100%', borderRadius: 5 },
  waPercentText: { fontSize: 14, color: '#667781', fontWeight: '900' },
  waViewVotesBtn: { marginTop: 10, borderTopWidth: 1, borderTopColor: '#f0f2f5', paddingTop: 15, alignItems: 'center' },
  waViewVotesText: { color: WA_BLUE, fontSize: 13, fontWeight: '700' },
  voterAvatars: { flexDirection: 'row', marginTop: 10 },
  voterDot: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#fff', justifyContent: 'center', alignItems: 'center' },
  voterInitial: { fontSize: 8, fontWeight: '900', color: '#fff' },
  integrityBadge: { alignItems: 'center', marginTop: 20, flexDirection: 'row', justifyContent: 'center' },
  integrityText: { fontSize: 12, color: '#667781', fontWeight: '500', marginLeft: 8 },
});
