import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useFavorites } from '../context/Favorites.js';
import { useTheme } from '../context/Theme';

export default function RestaurantCardHorizontal({ data }) {
  const navigation = useNavigation();
  const { toggleFavorite, isFavorite } = useFavorites();
  const saved = isFavorite(data.id);
  const { colors } = useTheme();
  const styles = getStyles(colors);

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.9}
      onPress={() => navigation.navigate('RestaurantDetails', { id: data.id })}
    >
      <View style={styles.imageWrapper}>
        <Image source={{ uri: data.image }} style={styles.image} />

        {data.isHighlight && (
          <View style={[styles.badge, styles.badgeHighlight]}>
            <Text style={styles.badgeText}>DESTAQUE</Text>
          </View>
        )}
        {data.isNew && (
          <View style={[styles.badge, styles.badgeNew]}>
            <Text style={styles.badgeText}>NOVO</Text>
          </View>
        )}

        <Pressable
          style={styles.favoriteBtn}
          hitSlop={10}
          onPress={(e) => {
            e.stopPropagation();
            toggleFavorite(data);
          }}
        >
          <Ionicons
            name={saved ? 'heart' : 'heart-outline'}
            size={18}
            color={saved ? colors.statusClosed : colors.textMuted}
          />
        </Pressable>
      </View>

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>{data.name}</Text>
        <View style={styles.meta}>
          <View style={styles.rating}>
            <Ionicons name="star" size={14} color={colors.secondary} />
            <Text style={styles.ratingText}>{data.rating}</Text>
          </View>
          <Text style={styles.neighborhood}>{data.neighborhood}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const getStyles = (colors) => StyleSheet.create({
  card: {
    width: 240,
    backgroundColor: colors.surface,
    borderRadius: 16,
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  imageWrapper: {
    height: 140,
    width: '100%',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    top: 12,
    left: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeHighlight: {
    backgroundColor: colors.secondary,
  },
  badgeNew: {
    backgroundColor: colors.statusNew,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  favoriteBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textMain,
    marginBottom: 4,
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textMain,
  },
  neighborhood: {
    fontSize: 14,
    color: colors.textMuted,
  },
});