import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, SafeAreaView, Alert } from 'react-native';
import { useAuthStore } from '../../store/authStore';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export const ProfileScreen = () => {
  const { logout, userData } = useAuthStore();
  const [hideSensitive, setHideSensitive] = React.useState(false);

  const handlePress = (featureName: string) => {
    Alert.alert('Coming Soon', `${featureName} will be available in the next update!`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => handlePress('Back')}>
            <Ionicons name="chevron-back" size={24} color="#333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.userInfo}>
          <Text style={styles.userName}>{userData?.name || 'Guest User'}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}>
            <Ionicons name="mail-outline" size={14} color="#666" />
            <Text style={{ fontSize: 14, color: '#666', marginLeft: 6 }}>{userData?.email || 'No Email'}</Text>
          </View>
          <View style={styles.userMetaRow}>
            <View style={styles.userMeta}>
              <Ionicons name="call-outline" size={14} color="#666" />
              <Text style={styles.metaText}>{userData?.phone || 'No Phone'}</Text>
            </View>
            <View style={styles.userMeta}>
              <MaterialCommunityIcons name="cake-variant-outline" size={14} color="#666" />
              <Text style={styles.metaText}>{userData?.dob || 'Add DOB'}</Text>
            </View>
          </View>
        </View>

        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionBox} onPress={() => handlePress('Blinkit Money')}>
            <Ionicons name="wallet-outline" size={24} color="#333" />
            <Text style={styles.actionText}>Blinkit Money</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBox} onPress={() => handlePress('Support')}>
            <Ionicons name="chatbubble-ellipses-outline" size={24} color="#333" />
            <Text style={styles.actionText}>Support</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBox} onPress={() => handlePress('Payments')}>
            <Ionicons name="card-outline" size={24} color="#333" />
            <Text style={styles.actionText}>Payments</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.settingsGroup}>
          <TouchableOpacity style={styles.settingRow} onPress={() => handlePress('App Update')}>
            <View style={styles.settingLeft}>
              <Ionicons name="sync" size={20} color="#333" />
              <Text style={styles.settingTitle}>App Update Available</Text>
            </View>
            <View style={styles.settingRight}>
              <View style={styles.versionBadge}>
                <Text style={styles.versionText}>v18.65.0</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#999" />
            </View>
          </TouchableOpacity>
          <View style={styles.divider} />
          
          <TouchableOpacity style={styles.settingRow} onPress={() => handlePress('Appearance')}>
            <View style={styles.settingLeft}>
              <Ionicons name="contrast-outline" size={20} color="#333" />
              <Text style={styles.settingTitle}>Appearance</Text>
            </View>
            <View style={styles.settingRight}>
              <View style={styles.dropdownBadge}>
                <Text style={styles.dropdownText}>Automatic</Text>
                <Ionicons name="chevron-down" size={12} color="#666" />
              </View>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.sensitiveBox}>
          <View style={styles.sensitiveIcon}>
            <Ionicons name="eye-off" size={20} color="#1b8e4e" />
          </View>
          <View style={styles.sensitiveTextContainer}>
            <Text style={styles.sensitiveTitle}>Hide sensitive items</Text>
            <Text style={styles.sensitiveDesc}>Sexual wellness, nicotine products and other sensitive items will be hidden</Text>
            <TouchableOpacity onPress={() => handlePress('Know more')}>
              <Text style={styles.knowMore}>Know more</Text>
            </TouchableOpacity>
          </View>
          <Switch 
            value={hideSensitive} 
            onValueChange={setHideSensitive}
            trackColor={{ false: '#e0e0e0', true: '#1b8e4e' }}
            thumbColor={'#fff'}
          />
        </View>

        <Text style={styles.sectionHeader}>YOUR INFORMATION</Text>

        <View style={styles.infoList}>
          <InfoRow icon="bag-handle-outline" title="Your orders" onPress={() => handlePress('Your orders')} />
          <InfoRow icon="heart-outline" title="Your wishlist" onPress={() => handlePress('Your wishlist')} />
          <InfoRow icon="restaurant-outline" title="Bookmarked recipes" onPress={() => handlePress('Bookmarked recipes')} />
          <InfoRow icon="document-text-outline" title="Your prescriptions" onPress={() => handlePress('Your prescriptions')} />
          <InfoRow icon="book-outline" title="Address book" onPress={() => handlePress('Address book')} />
          <InfoRow icon="document-outline" title="GST details" onPress={() => handlePress('GST details')} />
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
        
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const InfoRow = ({ icon, title, onPress }: { icon: any, title: string, onPress: () => void }) => (
  <TouchableOpacity style={styles.infoRow} onPress={onPress}>
    <View style={styles.infoIconBox}>
      <Ionicons name={icon} size={18} color="#333" />
    </View>
    <Text style={styles.infoTitle}>{title}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  userInfo: {
    marginTop: 8,
    marginBottom: 24,
  },
  userName: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 8,
  },
  userMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  metaText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 4,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  actionBox: {
    width: '31%',
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  actionText: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '600',
    color: '#444',
  },
  settingsGroup: {
    borderWidth: 1,
    borderColor: '#f0f0f0',
    borderRadius: 16,
    marginBottom: 16,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingTitle: {
    fontSize: 15,
    color: '#333',
    marginLeft: 12,
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  versionBadge: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 8,
  },
  versionText: {
    fontSize: 12,
    color: '#666',
  },
  dropdownBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f4f8',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  dropdownText: {
    fontSize: 14,
    color: '#444',
    marginRight: 4,
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginLeft: 48,
  },
  sensitiveBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: '#e0ecd0',
    borderRadius: 16,
    padding: 16,
    marginBottom: 32,
  },
  sensitiveIcon: {
    backgroundColor: '#eaf4e0',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  sensitiveTextContainer: {
    flex: 1,
  },
  sensitiveTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  sensitiveDesc: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
    marginBottom: 6,
  },
  knowMore: {
    fontSize: 13,
    color: '#1b8e4e',
    fontWeight: '600',
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#888',
    letterSpacing: 1,
    marginBottom: 16,
    marginLeft: 4,
  },
  infoList: {
    marginBottom: 24,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  infoIconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f8f8f8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  infoTitle: {
    fontSize: 15,
    color: '#333',
  },
  logoutButton: {
    backgroundColor: '#ffeeee',
    borderWidth: 1,
    borderColor: '#ffcccc',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  logoutText: {
    color: '#d32f2f',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
