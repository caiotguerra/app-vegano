import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, useNavigation } from '@react-navigation/native';
import { mockRestaurants, mockMenu } from '../data/mockData';
import { colors } from '../theme/colors';

const { width } = Dimensions.get('window');

export default function RestaurantDetailsScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { id } = route.params;
  
  const restaurant = mockRestaurants.find(r => r.id === parseInt(id)) || mockRestaurants[0];

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Cover */}
        <View style={styles.coverContainer}>
          <Image source={{ uri: restaurant.image }} style={styles.coverImage} />
          <View style={styles.headerNav}>
            <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.goBack()}>
              <Ionicons name="chevron-back" size={24} color={colors.textMain} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn}>
              <Ionicons name="share-social-outline" size={20} color={colors.textMain} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <Text style={styles.title}>{restaurant.name}</Text>
          <Text style={styles.cuisine}>{restaurant.cuisine}</Text>
          
          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Ionicons name="star" size={16} color={colors.secondary} />
              <Text style={styles.metaTextBold}>{restaurant.rating} (500+)</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={16} color={colors.textMuted} />
              <Text style={styles.metaText}>{restaurant.distance} • {restaurant.time}</Text>
            </View>
          </View>

          <Text style={styles.description}>{restaurant.description}</Text>

          <View style={styles.infoBox}>
            <View style={styles.infoRow}>
              <Ionicons name="location-outline" size={20} color={colors.textMuted} style={styles.infoIcon} />
              <View>
                <Text style={styles.infoTitle}>{restaurant.address}</Text>
                <TouchableOpacity>
                  <Text style={styles.linkText}>Ver rota no mapa nativo</Text>
                </TouchableOpacity>
              </View>
            </View>
            
            <View style={[styles.infoRow, { marginTop: 12 }]}>
              <Ionicons name="time-outline" size={20} color={colors.textMuted} style={styles.infoIcon} />
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={[styles.dot, { backgroundColor: restaurant.isOpen ? colors.statusOpen : colors.statusClosed }]} />
                <Text style={styles.infoTitle}>{restaurant.isOpen ? 'Aberto agora' : 'Fechado'}</Text>
                <Text style={styles.infoSubtitle}> • Fecha às {restaurant.closesAt}</Text>
              </View>
            </View>
          </View>

          {/* Menu */}
          <Text style={styles.sectionTitle}>Cardápio</Text>
          
          {mockMenu.map((section, idx) => (
            <View key={idx} style={styles.menuSection}>
              <Text style={styles.menuCategory}>{section.category}</Text>
              
              {section.items.map(item => (
                <View key={item.id} style={styles.menuItem}>
                  <View style={styles.menuItemTextContainer}>
                    <Text style={styles.menuItemName}>{item.name}</Text>
                    <Text style={styles.menuItemDesc}>{item.desc}</Text>
                    <Text style={styles.menuItemPrice}>{item.price}</Text>
                  </View>
                  <Image source={{ uri: item.image }} style={styles.menuItemImage} />
                </View>
              ))}
            </View>
          ))}
          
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
  coverContainer: {
    height: 250,
    width: '100%',
    position: 'relative',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  headerNav: {
    position: 'absolute',
    top: 50, // SafeArea margin approx
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  content: {
    backgroundColor: colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -24,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.textMain,
    marginBottom: 4,
  },
  cuisine: {
    fontSize: 14,
    color: colors.textMuted,
    marginBottom: 16,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaTextBold: {
    fontWeight: 'bold',
    color: colors.textMain,
  },
  metaText: {
    color: colors.textMuted,
  },
  description: {
    fontSize: 14,
    color: colors.textMuted,
    lineHeight: 20,
    marginBottom: 20,
  },
  infoBox: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 24,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  infoIcon: {
    marginTop: 2,
    marginRight: 12,
  },
  infoTitle: {
    fontWeight: '600',
    color: colors.textMain,
  },
  infoSubtitle: {
    color: colors.textMuted,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  linkText: {
    color: colors.primary,
    fontWeight: '600',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textMain,
    marginBottom: 16,
  },
  menuSection: {
    marginBottom: 24,
  },
  menuCategory: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textMain,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    marginBottom: 16,
  },
  menuItem: {
    flexDirection: 'row',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    paddingBottom: 16,
  },
  menuItemTextContainer: {
    flex: 1,
    paddingRight: 16,
  },
  menuItemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textMain,
    marginBottom: 4,
  },
  menuItemDesc: {
    fontSize: 13,
    color: colors.textMuted,
    marginBottom: 8,
    lineHeight: 18,
  },
  menuItemPrice: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.primary,
  },
  menuItemImage: {
    width: 90,
    height: 90,
    borderRadius: 12,
  },
});
