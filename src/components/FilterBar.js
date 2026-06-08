import React from 'react';
import { ScrollView, Text, TouchableOpacity, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { mockCategories } from '../data/mockData';
import { useFilters } from '../context/Filters.js';
import { useTheme } from '../context/Theme';

export default function FilterBar() {
  const { activeCategory, setActiveCategory, openNow, setOpenNow } = useFilters();
  const { colors } = useTheme();
  const styles = getStyles(colors);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContainer}
    >
      {mockCategories.map((category) => {
        const isActive = activeCategory === category;
        return (
          <TouchableOpacity
            key={category}
            style={[styles.chip, isActive && styles.chipActive]}
            onPress={() => setActiveCategory(category)}
          >
            <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
              {category}
            </Text>
          </TouchableOpacity>
        );
      })}

      <TouchableOpacity
        style={[styles.chip, styles.chipSpecial, openNow && styles.chipActive]}
        onPress={() => setOpenNow(!openNow)}
      >
        <Ionicons
          name="time-outline"
          size={14}
          color={openNow ? '#fff' : colors.primary}
          style={{ marginRight: 4 }}
        />
        <Text style={[styles.chipText, openNow && styles.chipTextActive]}>
          Aberto agora
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const getStyles = (colors) => StyleSheet.create({
  scrollContainer: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipSpecial: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: colors.primary,
    borderStyle: 'dashed',
  },
  chipText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textMain,
  },
  chipTextActive: {
    color: '#fff',
  },
});