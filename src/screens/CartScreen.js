import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useCart } from '../context/Cart';
import { useOrders } from '../context/Orders';
import { mockRestaurants } from '../data/mockData';
import { useTheme } from '../context/Theme';

export default function CartScreen() {
  const navigation = useNavigation();
  const { cartItems, cartTotal, removeItem, clearCart, restaurantId } = useCart();
  const { placeOrder } = useOrders();
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const restaurant = mockRestaurants.find(r => r.id === restaurantId);
  const deliveryFee = 5.90;
  const total = cartTotal + deliveryFee;

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    
    const order = placeOrder(restaurant?.name || 'Restaurante Desconhecido', cartItems, total);
    clearCart();
    
    // Navegar para rastreamento de pedido (substituindo a tela atual)
    navigation.replace('OrderTracking', { orderId: order.id });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={colors.textMain} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Seu Carrinho</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.container}>
        {cartItems.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="cart-outline" size={64} color={colors.textLight} />
            <Text style={styles.emptyText}>Seu carrinho está vazio</Text>
            <TouchableOpacity 
              style={styles.btnPrimary} 
              onPress={() => navigation.navigate('Início')}
            >
              <Text style={styles.btnPrimaryText}>Explorar Restaurantes</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <View style={styles.restaurantInfo}>
              <Text style={styles.restaurantName}>{restaurant?.name}</Text>
              <Text style={styles.restaurantAddr}>{restaurant?.address}</Text>
            </View>

            <View style={styles.itemsList}>
              {cartItems.map((item) => (
                <View key={item.id} style={styles.itemRow}>
                  <View style={styles.itemQuantity}>
                    <Text style={styles.quantityText}>{item.quantity}x</Text>
                  </View>
                  <View style={styles.itemDetails}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemPrice}>{item.price}</Text>
                  </View>
                  <TouchableOpacity onPress={() => removeItem(item.id)} style={styles.removeBtn}>
                    <Ionicons name="trash-outline" size={20} color={colors.statusClosed} />
                  </TouchableOpacity>
                </View>
              ))}
            </View>

            <View style={styles.summaryBox}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Subtotal</Text>
                <Text style={styles.summaryValue}>R$ {cartTotal.toFixed(2).replace('.', ',')}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Taxa de Entrega</Text>
                <Text style={styles.summaryValue}>R$ {deliveryFee.toFixed(2).replace('.', ',')}</Text>
              </View>
              <View style={[styles.summaryRow, styles.totalRow]}>
                <Text style={styles.totalLabel}>Total a pagar</Text>
                <Text style={styles.totalValue}>R$ {total.toFixed(2).replace('.', ',')}</Text>
              </View>
            </View>
          </>
        )}
      </ScrollView>

      {cartItems.length > 0 && (
        <View style={styles.footer}>
          <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout}>
            <Text style={styles.checkoutText}>Finalizar Pedido</Text>
            <Text style={styles.checkoutPrice}>R$ {total.toFixed(2).replace('.', ',')}</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const getStyles = (colors) => StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.surface },
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: 16, backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: colors.textMain },
  backBtn: { padding: 4 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 100 },
  emptyText: { fontSize: 16, color: colors.textMuted, marginVertical: 16 },
  btnPrimary: { backgroundColor: colors.primary, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 8 },
  btnPrimaryText: { color: '#fff', fontWeight: 'bold' },
  restaurantInfo: { padding: 20, backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border },
  restaurantName: { fontSize: 18, fontWeight: 'bold', color: colors.textMain },
  restaurantAddr: { fontSize: 14, color: colors.textMuted, marginTop: 4 },
  itemsList: { backgroundColor: colors.surface, marginTop: 16, paddingHorizontal: 20 },
  itemRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: colors.border },
  itemQuantity: { width: 30, height: 30, backgroundColor: colors.primaryLight, borderRadius: 4, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  quantityText: { color: colors.primary, fontWeight: 'bold' },
  itemDetails: { flex: 1 },
  itemName: { fontSize: 16, fontWeight: '500', color: colors.textMain },
  itemPrice: { fontSize: 14, color: colors.textMuted, marginTop: 4 },
  removeBtn: { padding: 8 },
  summaryBox: { backgroundColor: colors.surface, marginTop: 16, padding: 20 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  summaryLabel: { color: colors.textMuted, fontSize: 14 },
  summaryValue: { color: colors.textMain, fontSize: 14, fontWeight: '500' },
  totalRow: { borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 16, marginTop: 4, marginBottom: 0 },
  totalLabel: { color: colors.textMain, fontSize: 18, fontWeight: 'bold' },
  totalValue: { color: colors.primary, fontSize: 18, fontWeight: 'bold' },
  footer: { padding: 20, backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.border },
  checkoutBtn: { backgroundColor: colors.primary, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderRadius: 12 },
  checkoutText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  checkoutPrice: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
