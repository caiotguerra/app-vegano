import React from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import RestaurantCardVertical from '../components/RestaurantCardVertical';
import { mockRestaurants } from '../data/mockData';
import { colors } from '../theme/colors';

export default function SavedScreen() {
  const savedRestaurants = mockRestaurants.slice(0, 2);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Restaurantes Salvos</Text>
        </View>
        
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.list}>
          {savedRestaurants.length > 0 ? (
            savedRestaurants.map(restaurant => (
              <RestaurantCardVertical key={restaurant.id} data={restaurant} />
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>Você ainda não salvou nenhum restaurante.</Text>
            </View>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textMain,
  },
  list: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: 16,
    textAlign: 'center',
  },
});
