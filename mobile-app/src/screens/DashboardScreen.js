import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../constants/theme';

const { width } = Dimensions.get('window');

const DashboardScreen = ({ navigation }) => {
  const [selectedFilter, setSelectedFilter] = useState('Barchasi');

  const stats = [
    {
      id: 1,
      title: 'Jami yuklar',
      value: '142',
      change: '+12%',
      icon: 'cube',
      colors: [COLORS.primary, COLORS.lightRed],
    },
    {
      id: 2,
      title: "Yo'ldagi yuklar",
      value: '38',
      change: '+5%',
      icon: 'car',
      colors: [COLORS.darkGray, '#616161'],
    },
    {
      id: 3,
      title: 'Yetkazilgan yuklar',
      value: '104',
      change: '+8%',
      icon: 'checkmark-circle',
      colors: [COLORS.info, '#42A5F5'],
    },
  ];

  const deliveries = [
    { id: '#12345', location: 'Toshkent sh.', status: 'delivered' },
    { id: '#12346', location: 'Samarqand sh.', status: 'in-transit' },
    { id: '#12347', location: 'Buxoro sh.', status: 'pending' },
    { id: '#12348', location: 'Andijon sh.', status: 'in-transit' },
    { id: '#12349', location: "Farg'ona sh.", status: 'delivered' },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered':
        return COLORS.success;
      case 'in-transit':
        return COLORS.info;
      case 'pending':
        return COLORS.warning;
      default:
        return COLORS.gray;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'delivered':
        return 'Yetkazildi';
      case 'in-transit':
        return "Yo'lda";
      case 'pending':
        return 'Kutilmoqda';
      default:
        return status;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <LinearGradient colors={[COLORS.primary, COLORS.darkRed]} style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>Xush kelibsiz!</Text>
            <Text style={styles.userName}>Azamat Yusupov</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={24} color={COLORS.white} />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>5</Text>
            </View>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          {stats.map((stat) => (
            <TouchableOpacity key={stat.id} style={styles.statCard}>
              <LinearGradient
                colors={stat.colors}
                style={styles.statIconContainer}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Ionicons name={stat.icon} size={24} color={COLORS.white} />
              </LinearGradient>
              <View style={styles.statInfo}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statTitle}>{stat.title}</Text>
                <Text style={styles.statChange}>{stat.change}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tezkor harakatlar</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.actionButton}>
              <View style={[styles.actionIcon, { backgroundColor: COLORS.paleRed }]}>
                <Ionicons name="add-circle" size={28} color={COLORS.primary} />
              </View>
              <Text style={styles.actionText}>Yangi yuk</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <View style={[styles.actionIcon, { backgroundColor: '#E3F2FD' }]}>
                <Ionicons name="search" size={28} color={COLORS.info} />
              </View>
              <Text style={styles.actionText}>Qidirish</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <View style={[styles.actionIcon, { backgroundColor: '#FFF3E0' }]}>
                <Ionicons name="location" size={28} color={COLORS.warning} />
              </View>
              <Text style={styles.actionText}>Kuzatish</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <View style={[styles.actionIcon, { backgroundColor: '#E8F5E9' }]}>
                <Ionicons name="bar-chart" size={28} color={COLORS.success} />
              </View>
              <Text style={styles.actionText}>Hisobotlar</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Filters */}
        <View style={styles.section}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {['Barchasi', "Yo'lda", 'Kutilmoqda', 'Yetkazilgan'].map((filter) => (
              <TouchableOpacity
                key={filter}
                style={[
                  styles.filterChip,
                  selectedFilter === filter && styles.filterChipActive,
                ]}
                onPress={() => setSelectedFilter(filter)}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    selectedFilter === filter && styles.filterChipTextActive,
                  ]}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Recent Deliveries */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>So'nggi yuklar</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Deliveries')}>
              <Text style={styles.viewAll}>Hammasi</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.deliveriesList}>
            {deliveries.map((delivery) => (
              <TouchableOpacity key={delivery.id} style={styles.deliveryCard}>
                <View style={styles.deliveryLeft}>
                  <View
                    style={[
                      styles.deliveryIcon,
                      { backgroundColor: getStatusColor(delivery.status) + '20' },
                    ]}
                  >
                    <Ionicons
                      name={
                        delivery.status === 'delivered'
                          ? 'checkmark-circle'
                          : delivery.status === 'in-transit'
                          ? 'car'
                          : 'time'
                      }
                      size={20}
                      color={getStatusColor(delivery.status)}
                    />
                  </View>
                  <View>
                    <Text style={styles.deliveryId}>{delivery.id}</Text>
                    <Text style={styles.deliveryLocation}>{delivery.location}</Text>
                  </View>
                </View>
                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: getStatusColor(delivery.status) + '20' },
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      { color: getStatusColor(delivery.status) },
                    ]}
                  >
                    {getStatusText(delivery.status)}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Weekly Chart Preview */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Haftalik statistika</Text>
          <View style={styles.chartCard}>
            <View style={styles.chartContainer}>
              {[120, 160, 180, 140, 100, 70, 40].map((height, index) => (
                <View key={index} style={styles.barContainer}>
                  <LinearGradient
                    colors={[COLORS.primary, COLORS.lightRed]}
                    style={[styles.bar, { height }]}
                  />
                  <Text style={styles.barLabel}>
                    {['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'][index]}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>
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
    paddingBottom: 25,
    paddingHorizontal: SIZES.padding,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    ...FONTS.body2,
    color: COLORS.white,
    opacity: 0.9,
  },
  userName: {
    ...FONTS.h3,
    color: COLORS.white,
    marginTop: 4,
  },
  notificationButton: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: COLORS.white,
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    ...FONTS.body3,
    color: COLORS.primary,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 100,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SIZES.padding,
    marginTop: -30,
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    width: (width - SIZES.padding * 3) / 2,
    marginRight: SIZES.padding,
    marginBottom: SIZES.padding,
    ...SHADOWS.medium,
  },
  statIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  statInfo: {
    flex: 1,
  },
  statValue: {
    ...FONTS.h2,
    fontWeight: '700',
  },
  statTitle: {
    ...FONTS.body3,
    color: COLORS.gray,
    marginTop: 2,
  },
  statChange: {
    ...FONTS.body3,
    color: COLORS.success,
    marginTop: 2,
  },
  section: {
    marginBottom: 20,
    paddingHorizontal: SIZES.padding,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    ...FONTS.h4,
    fontWeight: '600',
  },
  viewAll: {
    ...FONTS.body2,
    color: COLORS.primary,
    fontWeight: '500',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    alignItems: 'center',
    flex: 1,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionText: {
    ...FONTS.body3,
    textAlign: 'center',
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    marginRight: 10,
    ...SHADOWS.light,
  },
  filterChipActive: {
    backgroundColor: COLORS.primary,
  },
  filterChipText: {
    ...FONTS.body2,
    color: COLORS.black,
  },
  filterChipTextActive: {
    color: COLORS.white,
    fontWeight: '600',
  },
  deliveriesList: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    ...SHADOWS.light,
  },
  deliveryCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  deliveryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  deliveryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  deliveryId: {
    ...FONTS.body2,
    fontWeight: '600',
  },
  deliveryLocation: {
    ...FONTS.body3,
    color: COLORS.gray,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  statusText: {
    ...FONTS.body3,
    fontWeight: '500',
  },
  chartCard: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    padding: 15,
    ...SHADOWS.light,
  },
  chartContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 180,
    paddingTop: 20,
  },
  barContainer: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 3,
  },
  bar: {
    width: '100%',
    borderRadius: 6,
  },
  barLabel: {
    ...FONTS.body3,
    marginTop: 8,
    color: COLORS.gray,
  },
});

export default DashboardScreen;
