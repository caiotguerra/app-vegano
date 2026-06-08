import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useOrders } from '../context/Orders';
import { useTheme } from '../context/Theme';

export default function OrdersScreen() {
  const navigation = useNavigation();
  const { orders } = useOrders();
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const renderOrderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.orderCard}
      onPress={() => item.isActive ? navigation.navigate('OrderTracking', { orderId: item.id }) : null}
    >
      <View style={styles.orderHeader}>
        <Text style={styles.restaurantName}>{item.restaurantName}</Text>
        <Text style={styles.orderDate}>{item.date}</Text>
      </View>
      
      <View style={styles.orderItems}>
        {item.items.map((cartItem, idx) => (
          <Text key={idx} style={styles.orderItemText}>
            {cartItem.quantity}x {cartItem.name}
          </Text>
        ))}
      </View>

      <View style={styles.orderFooter}>
        <View style={styles.statusBadge(item.isActive)}>
          <Text style={styles.statusText(item.isActive)}>{item.status}</Text>
        </View>
        <Text style={styles.orderTotal}>R$ {item.total.toFixed(2).replace('.', ',')}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={colors.textMain} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Meus Pedidos</Text>
        <View style={{ width: 24 }} />
      </View>

      <FlatList
        data={orders}
        keyExtractor={item => item.id}
        renderItem={renderOrderItem}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="receipt-outline" size={64} color={colors.textLight} />
            <Text style={styles.emptyText}>Você ainda não fez nenhum pedido.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const getStyles = (colors) => StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.surface },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: 16, backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: colors.textMain },
  backBtn: { padding: 4 },
  listContainer: { padding: 16, backgroundColor: colors.background, flexGrow: 1 },
  orderCard: { backgroundColor: colors.surface, borderRadius: 12, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: colors.border },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  restaurantName: { fontSize: 16, fontWeight: 'bold', color: colors.textMain },
  orderDate: { fontSize: 12, color: colors.textMuted },
  orderItems: { marginBottom: 16 },
  orderItemText: { fontSize: 14, color: colors.textMuted, marginBottom: 4 },
  orderFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 12 },
  statusBadge: (isActive) => ({
    backgroundColor: isActive ? colors.primaryLight : (colors.background === '#121212' ? '#333' : '#f1f5f9'),
    paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4
  }),
  statusText: (isActive) => ({
    color: isActive ? colors.primary : colors.textMuted, fontSize: 12, fontWeight: 'bold'
  }),
  orderTotal: { fontSize: 16, fontWeight: 'bold', color: colors.textMain },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 100 },
  emptyText: { fontSize: 16, color: colors.textMuted, marginTop: 16 }
});
