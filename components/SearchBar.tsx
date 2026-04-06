import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  StyleProp,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  ViewStyle
} from 'react-native';
import Colors from '../constants/Colors';
import { useColorScheme } from './useColorScheme';

interface SearchBarProps {
  placeholder?: string;
  onPressNotification?: () => void;
  onSearch?: (text: string) => void;
  style?: StyleProp<ViewStyle>;
  hasNotification?: boolean;
}

export function SearchBar({
  placeholder = "Cari kegiatan atau berita..",
  onPressNotification,
  onSearch,
  style,
  hasNotification = true
}: SearchBarProps) {
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = Colors[theme];

  return (
    <View style={[styles.container, style]}>
      <View style={styles.searchInner}>
        <Ionicons name="search" size={20} color="#94a3b8" style={styles.searchIcon} />
        <TextInput
          placeholder={placeholder}
          placeholderTextColor="#94a3b8"
          style={styles.searchInput}
          onChangeText={onSearch}
        />

        {hasNotification && (
          <TouchableOpacity
            style={styles.notificationButton}
            onPress={onPressNotification}
            activeOpacity={0.7}
          >
            <View style={styles.iconCircle}>
              <Ionicons name="notifications-outline" size={22} color={colors.tint} />
              <View style={styles.badge} />
            </View>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: 20,
    paddingVertical: 12,
    zIndex: 100,
    backgroundColor: '#134e4a', // Force matching dark teal from hero
  },
  searchInner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    height: 56,
    borderRadius: 28,
    paddingHorizontal: 16,
    // Premium Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 15,
    elevation: 8,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    fontSize: 15,
    color: '#1e293b',
    fontWeight: '500',
  },
  notificationButton: {
    marginLeft: 8,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  badge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 9,
    height: 9,
    borderRadius: 4.5,
    backgroundColor: '#ef4444',
    borderWidth: 2,
    borderColor: '#fff',
  }
});
