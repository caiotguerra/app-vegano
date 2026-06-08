import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/Theme';

export default function MapPlaceholder() {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  
  return (
    <View style={styles.container}>
      {/* Simulation of a map background with a grid pattern */}
      <View style={styles.mapBackground} />

      <View style={styles.overlay}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>5 restaurantes próximos</Text>
        </View>
      </View>

      {/* User Pin */}
      <View style={[styles.pinWrapper, { top: '50%', left: '50%' }]}>
        <View style={[styles.pinIcon, styles.userPin]}>
          <Text style={styles.userPinText}>Você</Text>
        </View>
        <View style={[styles.pinTail, styles.userPinTail]} />
      </View>

      {/* Restaurant Pin */}
      <TouchableOpacity style={[styles.pinWrapper, { top: '40%', left: '30%' }]}>
        <View style={styles.pinIcon}>
          <Text style={{ fontSize: 16 }}>🥗</Text>
        </View>
        <View style={styles.pinTail} />
      </TouchableOpacity>
      
      <TouchableOpacity style={[styles.pinWrapper, { top: '65%', left: '60%' }]}>
        <View style={styles.pinIcon}>
          <Text style={{ fontSize: 16 }}>🍕</Text>
        </View>
        <View style={styles.pinTail} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.centerBtn}>
        <Ionicons name="locate" size={24} color={colors.primary} />
      </TouchableOpacity>
    </View>
  );
}

const getStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    position: 'relative',
    overflow: 'hidden',
  },
  mapBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.background,
    opacity: 0.8,
  },
  overlay: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    alignItems: 'center',
    zIndex: 10,
  },
  badge: {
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
  pinWrapper: {
    position: 'absolute',
    alignItems: 'center',
    transform: [{ translateX: -16 }, { translateY: -40 }],
  },
  pinIcon: {
    width: 36,
    height: 36,
    backgroundColor: colors.surface,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  userPin: {
    backgroundColor: colors.statusNew,
    borderColor: colors.surface,
  },
  userPinText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  pinTail: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: colors.primary,
    marginTop: -2,
  },
  userPinTail: {
    borderTopColor: colors.statusNew,
  },
  centerBtn: {
    position: 'absolute',
    bottom: 20,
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
});
