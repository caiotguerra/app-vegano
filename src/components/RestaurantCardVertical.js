import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../theme/colors';

export default function RestaurantCardVertical({ data }) {
  const navigation = useNavigation();
  const [isSaved, setIsSaved] = useState(false);

  return (
    <TouchableOpacity 
      style={styles.card}
      activeOpacity={0.8}
      onPress={() => navigation.navigate('RestaurantDetails', { id: data.id })}
    >
      <Image source={{ uri: data.image }} style={styles.thumbnail} />
      
      <View style={styles.info}>
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title} numberOfLines={1}>{data.name}</Text>
            <Text style={styles.cuisine}>{data.cuisine}</Text>
          </View>
          <TouchableOpacity 
            onPress={() => setIsSaved(!isSaved)}
            style={styles.favoriteBtn}
          >
            <Ionicons 
              name={isSaved ? "heart" : "heart-outline"} 
              size={22} 
              color={isSaved ? colors.statusClosed : colors.textMuted} 
            />
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <View style={styles.rating}>
            <Ionicons name="star" size={14} color={colors.secondary} />
            <Text style={styles.ratingText}>{data.rating}</Text>
          </View>
          
          <View style={styles.status}>
            <View style={[styles.dot, { backgroundColor: data.isOpen ? colors.statusOpen : colors.statusClosed }]} />
            <Text style={styles.statusText}>{data.isOpen ? 'Aberto' : 'Fechado'}</Text>
          </View>
          
          <Text style={styles.distanceText}>{data.distance} • {data.time}</Text>
        </View>
        
        {!data.isOpen && (
          <Text style={styles.closesAtText}>Abre às 18:00</Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  thumbnail: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  info: {
    flex: 1,
    marginLeft: 16,
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textMain,
    marginBottom: 4,
  },
  cuisine: {
    fontSize: 12,
    color: colors.textMuted,
  },
  favoriteBtn: {
    padding: 4,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 8,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textMain,
  },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 12,
    color: colors.textMuted,
  },
  distanceText: {
    fontSize: 12,
    color: colors.textMuted,
  },
  closesAtText: {
    fontSize: 11,
    color: colors.statusClosed,
    marginTop: 4,
    fontWeight: '600',
  },
});
