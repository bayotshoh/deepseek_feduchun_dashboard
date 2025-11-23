import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Switch,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../constants/theme';

const ProfileScreen = ({ navigation }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  const userInfo = {
    name: 'Azamat Yusupov',
    phone: '+998 90 123 45 67',
    email: 'azamat.yusupov@example.com',
    role: 'Logistika mutaxassisi',
  };

  const stats = [
    { label: 'Jami yuklar', value: '142', icon: 'cube' },
    { label: 'Yetkazilgan', value: '104', icon: 'checkmark-circle' },
    { label: "Yo'lda", value: '38', icon: 'car' },
  ];

  const menuItems = [
    {
      id: 1,
      title: 'Shaxsiy ma\'lumotlar',
      icon: 'person-outline',
      screen: 'EditProfile',
    },
    {
      id: 2,
      title: 'Manzillar',
      icon: 'location-outline',
      screen: 'Addresses',
    },
    {
      id: 3,
      title: 'To\'lovlar',
      icon: 'card-outline',
      screen: 'Payments',
    },
    {
      id: 4,
      title: 'Xavfsizlik',
      icon: 'shield-checkmark-outline',
      screen: 'Security',
    },
  ];

  const settingsItems = [
    {
      id: 1,
      title: 'Bildirishnomalar',
      icon: 'notifications-outline',
      hasSwitch: true,
      value: notifications,
      onToggle: setNotifications,
    },
    {
      id: 2,
      title: 'Tungi rejim',
      icon: 'moon-outline',
      hasSwitch: true,
      value: isDarkMode,
      onToggle: setIsDarkMode,
    },
    {
      id: 3,
      title: 'Til',
      icon: 'language-outline',
      rightText: "O'zbekcha",
    },
  ];

  const supportItems = [
    { id: 1, title: 'Yordam', icon: 'help-circle-outline' },
    { id: 2, title: "Qo'llab-quvvatlash", icon: 'headset-outline' },
    { id: 3, title: 'Ilova haqida', icon: 'information-circle-outline' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <LinearGradient colors={[COLORS.primary, COLORS.darkRed]} style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Profil</Text>
          <TouchableOpacity>
            <Ionicons name="settings-outline" size={24} color={COLORS.white} />
          </TouchableOpacity>
        </View>

        {/* User Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {userInfo.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </Text>
            </View>
            <TouchableOpacity style={styles.editAvatarButton}>
              <Ionicons name="camera" size={16} color={COLORS.white} />
            </TouchableOpacity>
          </View>
          <View style={styles.userInfoContainer}>
            <Text style={styles.userName}>{userInfo.name}</Text>
            <Text style={styles.userRole}>{userInfo.role}</Text>
            <View style={styles.contactInfo}>
              <View style={styles.contactItem}>
                <Ionicons name="call-outline" size={14} color={COLORS.white} />
                <Text style={styles.contactText}>{userInfo.phone}</Text>
              </View>
              <View style={styles.contactItem}>
                <Ionicons name="mail-outline" size={14} color={COLORS.white} />
                <Text style={styles.contactText}>{userInfo.email}</Text>
              </View>
            </View>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        {/* Stats */}
        <View style={styles.statsContainer}>
          {stats.map((stat, index) => (
            <View key={index} style={styles.statItem}>
              <Ionicons name={stat.icon} size={24} color={COLORS.primary} />
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Menu Items */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hisob</Text>
          <View style={styles.menuCard}>
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.menuItem,
                  index === menuItems.length - 1 && styles.menuItemLast,
                ]}
                onPress={() => navigation.navigate(item.screen)}
              >
                <View style={styles.menuItemLeft}>
                  <View style={styles.menuIconContainer}>
                    <Ionicons name={item.icon} size={22} color={COLORS.primary} />
                  </View>
                  <Text style={styles.menuItemText}>{item.title}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={COLORS.gray} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sozlamalar</Text>
          <View style={styles.menuCard}>
            {settingsItems.map((item, index) => (
              <View
                key={item.id}
                style={[
                  styles.menuItem,
                  index === settingsItems.length - 1 && styles.menuItemLast,
                ]}
              >
                <View style={styles.menuItemLeft}>
                  <View style={styles.menuIconContainer}>
                    <Ionicons name={item.icon} size={22} color={COLORS.primary} />
                  </View>
                  <Text style={styles.menuItemText}>{item.title}</Text>
                </View>
                {item.hasSwitch ? (
                  <Switch
                    value={item.value}
                    onValueChange={item.onToggle}
                    trackColor={{ false: COLORS.lightGray, true: COLORS.primary }}
                    thumbColor={COLORS.white}
                  />
                ) : (
                  <View style={styles.menuItemRight}>
                    {item.rightText && (
                      <Text style={styles.rightText}>{item.rightText}</Text>
                    )}
                    <Ionicons name="chevron-forward" size={20} color={COLORS.gray} />
                  </View>
                )}
              </View>
            ))}
          </View>
        </View>

        {/* Support */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Yordam</Text>
          <View style={styles.menuCard}>
            {supportItems.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.menuItem,
                  index === supportItems.length - 1 && styles.menuItemLast,
                ]}
              >
                <View style={styles.menuItemLeft}>
                  <View style={styles.menuIconContainer}>
                    <Ionicons name={item.icon} size={22} color={COLORS.primary} />
                  </View>
                  <Text style={styles.menuItemText}>{item.title}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={COLORS.gray} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton}>
          <Ionicons name="log-out-outline" size={20} color={COLORS.error} />
          <Text style={styles.logoutText}>Chiqish</Text>
        </TouchableOpacity>

        <Text style={styles.versionText}>Versiya 1.0.0</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.lightGray,
  },
  header: {
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: SIZES.padding,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  headerTitle: {
    ...FONTS.h3,
    color: COLORS.white,
  },
  profileCard: {
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  avatarText: {
    ...FONTS.h2,
    color: COLORS.primary,
    fontWeight: '700',
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: COLORS.white,
  },
  userInfoContainer: {
    alignItems: 'center',
  },
  userName: {
    ...FONTS.h3,
    color: COLORS.white,
    marginBottom: 4,
  },
  userRole: {
    ...FONTS.body2,
    color: COLORS.white,
    opacity: 0.9,
    marginBottom: 12,
  },
  contactInfo: {
    alignItems: 'center',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  contactText: {
    ...FONTS.body3,
    color: COLORS.white,
    marginLeft: 6,
    opacity: 0.9,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 100,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    marginHorizontal: SIZES.padding,
    marginTop: -20,
    borderRadius: SIZES.radius,
    padding: 20,
    justifyContent: 'space-around',
    ...SHADOWS.medium,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    ...FONTS.h3,
    fontWeight: '700',
    marginTop: 8,
  },
  statLabel: {
    ...FONTS.body3,
    color: COLORS.gray,
    marginTop: 4,
    textAlign: 'center',
  },
  section: {
    marginTop: 20,
    paddingHorizontal: SIZES.padding,
  },
  sectionTitle: {
    ...FONTS.body2,
    fontWeight: '600',
    color: COLORS.gray,
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  menuCard: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    ...SHADOWS.light,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.paleRed,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuItemText: {
    ...FONTS.body2,
    flex: 1,
  },
  menuItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rightText: {
    ...FONTS.body2,
    color: COLORS.gray,
    marginRight: 8,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    marginHorizontal: SIZES.padding,
    marginTop: 30,
    padding: 15,
    borderRadius: SIZES.radius,
    borderWidth: 1,
    borderColor: COLORS.error + '30',
  },
  logoutText: {
    ...FONTS.body2,
    color: COLORS.error,
    fontWeight: '600',
    marginLeft: 8,
  },
  versionText: {
    ...FONTS.body3,
    color: COLORS.gray,
    textAlign: 'center',
    marginTop: 20,
  },
});

export default ProfileScreen;
