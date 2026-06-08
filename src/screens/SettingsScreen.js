import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/Theme';

export default function SettingsScreen() {
  const navigation = useNavigation();
  const { isDark, toggleTheme, colors } = useTheme();
  const styles = getStyles(colors);
  
  const [notifications, setNotifications] = useState(true);
  const [emailPromo, setEmailPromo] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={colors.textMain} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Configurações</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.container}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notificações</Text>
          <View style={styles.settingRow}>
            <View>
              <Text style={styles.settingText}>Notificações Push</Text>
              <Text style={styles.settingSubtext}>Avisos sobre o status do pedido</Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: colors.border, true: colors.primaryLight }}
              thumbColor={notifications ? colors.primary : '#f4f3f4'}
            />
          </View>
          
          <View style={styles.settingRow}>
            <View>
              <Text style={styles.settingText}>E-mails Promocionais</Text>
              <Text style={styles.settingSubtext}>Receber cupons e novidades</Text>
            </View>
            <Switch
              value={emailPromo}
              onValueChange={setEmailPromo}
              trackColor={{ false: colors.border, true: colors.primaryLight }}
              thumbColor={emailPromo ? colors.primary : '#f4f3f4'}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Aparência</Text>
          <View style={styles.settingRow}>
            <Text style={styles.settingText}>Modo Escuro</Text>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: colors.border, true: colors.primaryLight }}
              thumbColor={isDark ? colors.primary : '#f4f3f4'}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sobre o App</Text>
          <TouchableOpacity style={styles.linkRow}>
            <Text style={styles.settingText}>Termos de Uso e Privacidade</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.textLight} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.linkRow}>
            <Text style={styles.settingText}>Versão do Aplicativo</Text>
            <Text style={styles.settingSubtext}>1.0.0</Text>
          </TouchableOpacity>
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
  section: { backgroundColor: colors.surface, marginTop: 16, padding: 16, borderTopWidth: 1, borderBottomWidth: 1, borderColor: colors.border },
  sectionTitle: { fontSize: 14, fontWeight: 'bold', color: colors.textMuted, marginBottom: 16, textTransform: 'uppercase' },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  settingText: { fontSize: 16, color: colors.textMain, fontWeight: '500' },
  settingSubtext: { fontSize: 13, color: colors.textMuted, marginTop: 4 },
  linkRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border }
});
