import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Modal, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/Theme';

export default function PaymentsScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const [paymentMethods, setPaymentMethods] = useState([
    { id: 1, type: 'credit', name: 'Mastercard', ending: '4321', isDefault: true },
    { id: 2, type: 'pix', name: 'Pix', ending: '', isDefault: false }
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [newCardName, setNewCardName] = useState('');
  const [newCardEnding, setNewCardEnding] = useState('');

  const handleAddCard = () => {
    if (newCardName && newCardEnding) {
      setPaymentMethods([
        ...paymentMethods,
        {
          id: Date.now(),
          type: 'credit',
          name: newCardName,
          ending: newCardEnding.slice(-4), // Just store last 4 digits
          isDefault: false
        }
      ]);
      setModalVisible(false);
      setNewCardName('');
      setNewCardEnding('');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={colors.textMain} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Formas de Pagamento</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.container}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Seus cartões e contas</Text>
          
          {paymentMethods.map(method => (
            <View key={method.id} style={styles.cardRow}>
              <View style={styles.cardIcon}>
                <Ionicons 
                  name={method.type === 'credit' ? 'card-outline' : 'qr-code-outline'} 
                  size={24} 
                  color={colors.primary} 
                />
              </View>
              <View style={styles.cardDetails}>
                <Text style={styles.cardName}>{method.name} {method.ending ? `•••• ${method.ending}` : ''}</Text>
                {method.isDefault && <Text style={styles.defaultBadge}>Principal</Text>}
              </View>
              <TouchableOpacity>
                <Ionicons name="ellipsis-vertical" size={20} color={colors.textLight} />
              </TouchableOpacity>
            </View>
          ))}

          <TouchableOpacity style={styles.addBtn} onPress={() => setModalVisible(true)}>
            <Ionicons name="add-circle-outline" size={24} color={colors.primary} />
            <Text style={styles.addBtnText}>Adicionar novo cartão</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Saldos e Vouchers</Text>
          <View style={styles.cardRow}>
            <View style={[styles.cardIcon, { backgroundColor: '#fdf2f8' }]}>
              <Ionicons name="gift-outline" size={24} color="#db2777" />
            </View>
            <View style={styles.cardDetails}>
              <Text style={styles.cardName}>Carteira App Vegano</Text>
              <Text style={styles.walletBalance}>R$ 15,00</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Modal to add new card */}
      <Modal visible={modalVisible} transparent={true} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Adicionar Cartão</Text>
            
            <Text style={styles.inputLabel}>Bandeira (ex: Visa)</Text>
            <TextInput
              style={styles.input}
              placeholder="Visa, Elo, Mastercard..."
              placeholderTextColor={colors.textLight}
              value={newCardName}
              onChangeText={setNewCardName}
            />
            
            <Text style={styles.inputLabel}>Últimos 4 dígitos</Text>
            <TextInput
              style={styles.input}
              placeholder="1234"
              placeholderTextColor={colors.textLight}
              value={newCardEnding}
              onChangeText={setNewCardEnding}
              keyboardType="numeric"
              maxLength={4}
            />

            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.modalCancelBtn} onPress={() => setModalVisible(false)}>
                <Text style={styles.modalCancelText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalAddBtn} onPress={handleAddCard}>
                <Text style={styles.modalAddText}>Salvar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const getStyles = (colors) => StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.surface },
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: 16, backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: colors.textMain },
  backBtn: { padding: 4 },
  section: { backgroundColor: colors.surface, borderRadius: 12, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: colors.border },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: colors.textMain, marginBottom: 16 },
  cardRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: colors.border },
  cardIcon: { width: 48, height: 48, borderRadius: 8, backgroundColor: colors.primaryLight, justifyContent: 'center', alignItems: 'center' },
  cardDetails: { flex: 1, marginLeft: 12 },
  cardName: { fontSize: 16, fontWeight: '500', color: colors.textMain },
  defaultBadge: { fontSize: 12, color: colors.primary, marginTop: 4, fontWeight: '600' },
  walletBalance: { fontSize: 14, color: '#db2777', marginTop: 4, fontWeight: 'bold' },
  addBtn: { flexDirection: 'row', alignItems: 'center', paddingTop: 8 },
  addBtnText: { marginLeft: 8, fontSize: 16, color: colors.primary, fontWeight: '500' },
  
  // Modal styles
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
  modalContent: { backgroundColor: colors.surface, borderRadius: 16, padding: 24 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: colors.textMain, marginBottom: 16 },
  inputLabel: { fontSize: 14, color: colors.textMuted, marginBottom: 8 },
  input: { backgroundColor: colors.background, borderWidth: 1, borderColor: colors.border, borderRadius: 8, padding: 12, color: colors.textMain, marginBottom: 16 },
  modalActions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 8 },
  modalCancelBtn: { padding: 12, marginRight: 8 },
  modalCancelText: { color: colors.textMuted, fontWeight: 'bold' },
  modalAddBtn: { backgroundColor: colors.primary, paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8 },
  modalAddText: { color: '#fff', fontWeight: 'bold' },
});
