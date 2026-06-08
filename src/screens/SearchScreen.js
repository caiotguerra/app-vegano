import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import RestaurantCardVertical from '../components/RestaurantCardVertical';
import { mockRestaurants } from '../data/mockData';
import { useFilters } from '../context/Filters.js';
import { useTheme } from '../context/Theme';

const allSuggestions = [
  ...mockRestaurants.map(r => ({ label: r.name, type: 'restaurante' })),
  ...mockRestaurants.map(r => ({ label: r.neighborhood, type: 'bairro' })),
].filter((item, index, self) =>
  index === self.findIndex(t => t.label === item.label)
);

export default function SearchScreen() {
  const { activeCategory, openNow } = useFilters();
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const suggestions = query.length >= 1
    ? allSuggestions.filter(s =>
        s.label.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const filtered = mockRestaurants.filter(r => {
    const matchesQuery =
      r.name.toLowerCase().includes(query.toLowerCase()) ||
      r.neighborhood.toLowerCase().includes(query.toLowerCase());
    const matchesCategory =
      activeCategory === 'Todos' ||
      r.cuisine.toLowerCase().includes(activeCategory.toLowerCase());
    const matchesOpen = !openNow || r.isOpen;
    return matchesQuery && matchesCategory && matchesOpen;
  });

  const handleSelectSuggestion = (label) => {
    setQuery(label);
    setShowSuggestions(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <SearchBar
          value={query}
          onChangeText={(text) => {
            setQuery(text);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
        />

        {showSuggestions && suggestions.length > 0 && (
          <View style={styles.suggestionsBox}>
            {suggestions.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.suggestionItem}
                onPress={() => handleSelectSuggestion(item.label)}
              >
                <Ionicons
                  name={item.type === 'bairro' ? 'location-outline' : 'restaurant-outline'}
                  size={16}
                  color={colors.textMuted}
                  style={{ marginRight: 10 }}
                />
                <View>
                  <Text style={styles.suggestionLabel}>{item.label}</Text>
                  <Text style={styles.suggestionType}>{item.type}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <View style={{ height: 56 }}>
          <FilterBar />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.list}>
          {filtered.length > 0 ? (
            filtered.map(restaurant => (
              <RestaurantCardVertical key={restaurant.id} data={restaurant} />
            ))
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="search-outline" size={64} color={colors.border} />
              <Text style={styles.emptyTitle}>Nenhum resultado</Text>
              <Text style={styles.emptyText}>
                Tente outro nome, bairro ou ajuste os filtros.
              </Text>
            </View>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const getStyles = (colors) => StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  suggestionsBox: {
    backgroundColor: colors.surface,
    marginHorizontal: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
    zIndex: 100,
    marginTop: -8,
    marginBottom: 8,
  },
  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  suggestionLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textMain,
  },
  suggestionType: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
  list: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    gap: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textMain,
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: 40,
  },
});