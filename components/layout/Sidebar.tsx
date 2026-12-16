import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Theme } from '../../constants/theme';

export function Sidebar(props: any) {
  const router = useRouter();
  const [masterOpen, setMasterOpen] = useState(true);

  const nav = (path: any) => {
    props.navigation.closeDrawer();
    router.push(path);
  };

  return (
    <DrawerContentScrollView {...props} style={{ backgroundColor: Theme.colors.secondary }}>
      <View style={styles.brand}>
        <View style={styles.logoBox}>
          <Ionicons name="business" size={22} color="#FFF" />
        </View>
        <View>
          <Text style={styles.brandText}>URBAN ESTATES</Text>
          <Text style={styles.brandSub}>Real Estate Portal</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.item} onPress={() => nav('/(executive)/dashboard')}>
        <Ionicons name="grid-outline" size={20} color="#60A5FA" />
        <Text style={styles.itemText}>Dashboard</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.item} onPress={() => setMasterOpen(!masterOpen)}>
        <Ionicons name="folder-open-outline" size={20} color="#FBBF24" />
        <Text style={styles.itemText}>Master</Text>
        <Ionicons name={masterOpen ? 'chevron-up' : 'chevron-down'} size={18} color="#94A3B8" />
      </TouchableOpacity>

      {masterOpen && (
        <View style={styles.subMenu}>
          <TouchableOpacity style={styles.subItem} onPress={() => nav('/(auth)/register')}>
            <Text style={styles.subText}>• User Registration / Login</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.subItem} onPress={() => nav('/(auth)/exec-kyc')}>
            <Text style={styles.subText}>• Executive KYC / Login</Text>
          </TouchableOpacity>
        </View>
      )}

      <Text style={styles.sectionLabel}>USER PANEL</Text>
      <TouchableOpacity style={styles.item} onPress={() => nav('/(user)/listings')}>
        <Ionicons name="search-outline" size={20} color={Theme.colors.accent} />
        <Text style={styles.itemText}>Property Listings</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.item} onPress={() => nav('/(user)/add-property')}>
        <Ionicons name="add-circle-outline" size={20} color={Theme.colors.accent} />
        <Text style={styles.itemText}>Add Property</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.item} onPress={() => nav('/(user)/profile')}>
        <Ionicons name="person-outline" size={20} color={Theme.colors.accent} />
        <Text style={styles.itemText}>Profile Update</Text>
      </TouchableOpacity>

      <Text style={styles.sectionLabel}>EXECUTIVE PANEL</Text>
      <TouchableOpacity style={styles.item} onPress={() => nav('/(executive)/dashboard')}>
        <Ionicons name="stats-chart-outline" size={20} color="#A78BFA" />
        <Text style={styles.itemText}>Exec Dashboard</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.item} onPress={() => nav('/(executive)/verify-property')}>
        <Ionicons name="shield-checkmark-outline" size={20} color="#A78BFA" />
        <Text style={styles.itemText}>Field Add & Verify</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.item} onPress={() => nav('/(executive)/manage-listings')}>
        <Ionicons name="list-outline" size={20} color="#A78BFA" />
        <Text style={styles.itemText}>Manage Listings & Leads</Text>
      </TouchableOpacity>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  brand: { flexDirection: 'row', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderColor: '#1E293B', gap: 12 },
  logoBox: { width: 40, height: 40, borderRadius: 10, backgroundColor: Theme.colors.primary, alignItems: 'center', justifyContent: 'center' },
  brandText: { color: '#FFF', fontSize: 16, fontWeight: '800', letterSpacing: 0.5 },
  brandSub: { color: '#94A3B8', fontSize: 11 },
  item: { flexDirection: 'row', alignItems: 'center', paddingVertical: 13, paddingHorizontal: 20, gap: 12 },
  itemText: { color: '#F8FAFC', fontSize: 14, fontWeight: '500', flex: 1 },
  subMenu: { paddingLeft: 48, backgroundColor: '#0B1120', paddingVertical: 4 },
  subItem: { paddingVertical: 9 },
  subText: { color: '#CBD5E1', fontSize: 13 },
  sectionLabel: { color: '#64748B', fontSize: 11, fontWeight: '700', marginTop: 18, marginBottom: 4, marginLeft: 20, letterSpacing: 1 },
});
