import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ActivityIndicator } from 'react-native';
import MapView, { Marker, Callout } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { mockRestaurants } from '../data/mockData';
import { useLocation } from '../context/Location.js';
import { useTheme } from '../context/Theme';

export default function MapScreen() {
  const navigation = useNavigation();
  const mapRef = useRef(null);
  const { location, errorMsg, getRestaurantsWithDistance } = useLocation();
  const { colors } = useTheme();
  const styles = getStyles(colors);
  
  const [loading, setLoading] = useState(true);
  const restaurantsWithDistance = getRestaurantsWithDistance(mockRestaurants);

  useEffect(() => {
    if (location !== null) {
      setLoading(false);
    }
    const timer = setTimeout(() => setLoading(false), 5000);
    return () => clearTimeout(timer);
  }, [location]);

  const DEFAULT_REGION = {
    latitude: -22.95,
    longitude: -43.18,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  };

  const centerOnUser = () => {
    if (location && mapRef.current) {
      mapRef.current.animateToRegion({
        latitude: location.latitude,
        longitude: location.longitude,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      }, 800);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Mapa de Restaurantes</Text>
          <TouchableOpacity
            style={styles.listBtn}
            onPress={() => navigation.navigate('Início')}
          >
            <Ionicons name="list" size={18} color="#fff" />
            <Text style={styles.listBtnText}>Ver Lista</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={styles.loadingText}>Obtendo localização...</Text>
          </View>
        ) : (
          <View style={styles.mapContainer}>
            <MapView
              ref={mapRef}
              style={styles.map}
              initialRegion={
                location
                  ? {
                      latitude: location.latitude,
                      longitude: location.longitude,
                      latitudeDelta: 0.05,
                      longitudeDelta: 0.05,
                    }
                  : DEFAULT_REGION
              }
            >
              {location && (
                <Marker
                  coordinate={{
                    latitude: location.latitude,
                    longitude: location.longitude,
                  }}
                  title="Você está aqui"
                  pinColor={colors.statusNew}
                />
              )}

              {restaurantsWithDistance.map(restaurant => (
                <Marker
                  key={restaurant.id}
                  coordinate={{
                    latitude: restaurant.coordinates.lat,
                    longitude: restaurant.coordinates.lng,
                  }}
                  title={restaurant.name}
                  description={`${restaurant.cuisine} • ${restaurant.distance}`}
                >
                  <Callout onPress={() => navigation.navigate('RestaurantDetails', { id: restaurant.id })}>
                    <View style={styles.callout}>
                      <Text style={styles.calloutTitle}>{restaurant.name}</Text>
                      <Text style={styles.calloutSub}>{restaurant.cuisine}</Text>
                      <View style={styles.calloutRow}>
                        <Ionicons name="star" size={12} color={colors.secondary} />
                        <Text style={styles.calloutRating}>{restaurant.rating}</Text>
                        <Text style={styles.calloutDist}> • {restaurant.distance} • {restaurant.time}</Text>
                      </View>
                      <Text style={styles.calloutLink}>Ver detalhes →</Text>
                    </View>
                  </Callout>
                </Marker>
              ))}
            </MapView>

            <View style={styles.badge}>
              <Text style={styles.badgeText}>{restaurantsWithDistance.length} restaurantes próximos</Text>
            </View>

            <TouchableOpacity style={styles.centerBtn} onPress={centerOnUser}>
              <Ionicons name="locate" size={24} color={colors.primary} />
            </TouchableOpacity>

            {errorMsg && (
              <View style={styles.errorBox}>
                <Ionicons name="warning-outline" size={16} color={colors.secondary} />
                <Text style={styles.errorText}>{errorMsg}</Text>
              </View>
            )}
          </View>
        )}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    zIndex: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textMain,
  },
  listBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  listBtnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  loadingText: {
    color: colors.textMuted,
    fontSize: 14,
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  map: {
    flex: 1,
  },
  badge: {
    position: 'absolute',
    top: 16,
    alignSelf: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  badgeText: {
    fontWeight: '600',
    fontSize: 14,
    color: colors.textMain,
  },
  centerBtn: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    width: 56,
    height: 56,
    backgroundColor: colors.surface,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  errorBox: {
    position: 'absolute',
    bottom: 24,
    left: 20,
    right: 90,
    backgroundColor: colors.surface,
    padding: 12,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  errorText: {
    fontSize: 13,
    color: colors.textMuted,
    flex: 1,
  },
  callout: {
    width: 180,
    padding: 8,
  },
  calloutTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.textMain,
    marginBottom: 2,
  },
  calloutSub: {
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: 4,
  },
  calloutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  calloutRating: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textMain,
    marginLeft: 4,
  },
  calloutDist: {
    fontSize: 12,
    color: colors.textMuted,
  },
  calloutLink: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
  },
});