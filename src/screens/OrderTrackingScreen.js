import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useOrders } from '../context/Orders';
import { useTheme } from '../context/Theme';

const STEPS = ['Recebido', 'Preparando', 'A caminho', 'Entregue'];

export default function OrderTrackingScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { orderId } = route.params;
  const { orders } = useOrders();
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const order = orders.find(o => o.id === orderId);

  if (!order) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.textMain} />
          </TouchableOpacity>
        </View>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Pedido não encontrado.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const currentStepIndex = STEPS.indexOf(order.status) !== -1 ? STEPS.indexOf(order.status) : 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={colors.textMain} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Rastreio do Pedido</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.container}>
        <View style={styles.orderInfo}>
          <Text style={styles.orderId}>Pedido {order.id}</Text>
          <Text style={styles.restaurantName}>{order.restaurantName}</Text>
        </View>

        <View style={styles.trackingContainer}>
          {STEPS.map((step, index) => {
            const isCompleted = index <= currentStepIndex;
            const isLast = index === STEPS.length - 1;
            
            return (
              <View key={step} style={styles.stepRow}>
                <View style={styles.stepIndicator}>
                  <View style={[styles.stepDot, isCompleted && styles.stepDotActive]} />
                  {!isLast && <View style={[styles.stepLine, isCompleted && styles.stepLineActive]} />}
                </View>
                <View style={styles.stepContent}>
                  <Text style={[styles.stepText, isCompleted && styles.stepTextActive]}>{step}</Text>
                </View>
              </View>
            );
          })}
        </View>

        <View style={styles.detailsContainer}>
          <Text style={styles.detailsTitle}>Detalhes do Pedido</Text>
          {order.items.map((item, idx) => (
            <View key={idx} style={styles.itemRow}>
              <Text style={styles.itemQuantity}>{item.quantity}x</Text>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>{item.price}</Text>
            </View>
          ))}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>R$ {order.total.toFixed(2).replace('.', ',')}</Text>
          </View>
        </View>
      </ScrollView>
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
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 16, color: colors.textMuted },
  orderInfo: { padding: 20, backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border, alignItems: 'center' },
  orderId: { fontSize: 14, color: colors.textMuted, marginBottom: 4 },
  restaurantName: { fontSize: 22, fontWeight: 'bold', color: colors.textMain },
  trackingContainer: { padding: 30, backgroundColor: colors.surface, marginTop: 16 },
  stepRow: { flexDirection: 'row', minHeight: 60 },
  stepIndicator: { alignItems: 'center', width: 30 },
  stepDot: { width: 16, height: 16, borderRadius: 8, backgroundColor: colors.border, zIndex: 2 },
  stepDotActive: { backgroundColor: colors.primary },
  stepLine: { width: 2, flex: 1, backgroundColor: colors.border, marginVertical: -4 },
  stepLineActive: { backgroundColor: colors.primary },
  stepContent: { marginLeft: 16, paddingBottom: 30 },
  stepText: { fontSize: 16, color: colors.textMuted, fontWeight: '500' },
  stepTextActive: { color: colors.textMain, fontWeight: 'bold' },
  detailsContainer: { padding: 20, backgroundColor: colors.surface, marginTop: 16, marginBottom: 30 },
  detailsTitle: { fontSize: 18, fontWeight: 'bold', color: colors.textMain, marginBottom: 16 },
  itemRow: { flexDirection: 'row', marginBottom: 12 },
  itemQuantity: { width: 30, color: colors.primary, fontWeight: 'bold' },
  itemName: { flex: 1, color: colors.textMain },
  itemPrice: { color: colors.textMuted },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 16, paddingTop: 16, borderTopWidth: 1, borderTopColor: colors.border },
  totalLabel: { fontSize: 16, fontWeight: 'bold', color: colors.textMain },
  totalValue: { fontSize: 16, fontWeight: 'bold', color: colors.primary },
});
