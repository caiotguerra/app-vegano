import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import RestaurantCardHorizontal from '../components/RestaurantCardHorizontal';
import RestaurantCardVertical from '../components/RestaurantCardVertical';
import { mockRestaurants } from '../data/mockData';
import { colors } from '../theme/colors';

export default function HomeScreen() {
  const navigation = useNavigation();
  const highlights = mockRestaurants.filter(r => r.isHighlight);

  return (
    <View style={styles.container}>
      <Header />
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity activeOpacity={1} onPress={() => navigation.navigate('Buscar')}>
          <View pointerEvents="none">
            <SearchBar value="" onChangeText={() => {}} />
          </View>
        </TouchableOpacity>
        
        <FilterBar />

        {/* Section: Destaques da cidade */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Destaques da cidade</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>Ver todos</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalScroll}
          >
            {highlights.map((restaurant) => (
              <RestaurantCardHorizontal key={restaurant.id} data={restaurant} />
            ))}
          </ScrollView>
        </View>

        {/* Section: Próximos a você */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Próximos a você</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Mapa')}>
              <Text style={styles.seeAllText}>Ver mapa</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.verticalList}>
            {mockRestaurants.map((restaurant) => (
              <RestaurantCardVertical key={restaurant.id} data={restaurant} />
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  section: {
    marginTop: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textMain,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
  },
  horizontalScroll: {
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  verticalList: {
    paddingHorizontal: 20,
  },
});
