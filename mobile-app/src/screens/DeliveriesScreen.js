import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../constants/theme';

const DeliveriesScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('Barchasi');

  const deliveries = [
    {
      id: '#12345',
      from: 'Toshkent',
      to: 'Samarqand',
      status: 'delivered',
      date: '2024-03-15',
      weight: '250 kg',
      price: '150,000 so\'m',
    },
    {
      id: '#12346',
      from: 'Samarqand',
      to: 'Buxoro',
      status: 'in-transit',
      date: '2024-03-16',
      weight: '180 kg',
      price: '120,000 so\'m',
    },
    {
      id: '#12347',
      from: 'Buxoro',
      to: 'Xiva',
      status: 'pending',
      date: '2024-03-17',
      weight: '320 kg',
      price: '200,000 so\'m',
    },
    {
      id: '#12348',
      from: 'Toshkent',
      to: 'Andijon',
      status: 'in-transit',
      date: '2024-03-18',
      weight: '145 kg',
      price: '95,000 so\'m',
    },
    {
      id: '#12349',
      from: 'Farg\'ona',
      to: 'Namangan',
      status: 'delivered',
      date: '2024-03-19',
      weight: '280 kg',
      price: '180,000 so\'m',
    },
    {
      id: '#12350',
      from: 'Toshkent',
      to: 'Qashqadaryo',
      status: 'pending',
      date: '2024-03-20',
      weight: '410 kg',
      price: '250,000 so\'m',
    },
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

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered':
        return 'checkmark-circle';
      case 'in-transit':
        return 'car';
      case 'pending':
        return 'time';
      default:
        return 'help-circle';
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <LinearGradient colors={[COLORS.primary, COLORS.darkRed]} style={styles.header}>
        <View style={styles.headerContent}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={COLORS.white} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Yuklar</Text>
          <TouchableOpacity>
            <Ionicons name="filter" size={24} color={COLORS.white} />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={COLORS.gray} />
          <TextInput
            style={styles.searchInput}
            placeholder="Yuk ID yoki manzilni qidirish..."
            placeholderTextColor={COLORS.gray}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </LinearGradient>

      {/* Filters */}
      <View style={styles.filtersContainer}>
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

      {/* Deliveries List */}
      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        {deliveries.map((delivery) => (
          <TouchableOpacity
            key={delivery.id}
            style={styles.deliveryCard}
            onPress={() => navigation.navigate('DeliveryDetail', { delivery })}
          >
            <View style={styles.deliveryHeader}>
              <View style={styles.deliveryIdContainer}>
                <Text style={styles.deliveryId}>{delivery.id}</Text>
                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: getStatusColor(delivery.status) + '20' },
                  ]}
                >
                  <Ionicons
                    name={getStatusIcon(delivery.status)}
                    size={14}
                    color={getStatusColor(delivery.status)}
                  />
                  <Text
                    style={[
                      styles.statusText,
                      { color: getStatusColor(delivery.status) },
                    ]}
                  >
                    {getStatusText(delivery.status)}
                  </Text>
                </View>
              </View>
              <TouchableOpacity>
                <Ionicons name="ellipsis-vertical" size={20} color={COLORS.gray} />
              </TouchableOpacity>
            </View>

            <View style={styles.routeContainer}>
              <View style={styles.routePoint}>
                <View style={[styles.routeDot, { backgroundColor: COLORS.success }]} />
                <View style={styles.routeInfo}>
                  <Text style={styles.routeLabel}>Qayerdan</Text>
                  <Text style={styles.routeLocation}>{delivery.from}</Text>
                </View>
              </View>

              <View style={styles.routeLine} />

              <View style={styles.routePoint}>
                <View style={[styles.routeDot, { backgroundColor: COLORS.primary }]} />
                <View style={styles.routeInfo}>
                  <Text style={styles.routeLabel}>Qayerga</Text>
                  <Text style={styles.routeLocation}>{delivery.to}</Text>
                </View>
              </View>
            </View>

            <View style={styles.deliveryDetails}>
              <View style={styles.detailItem}>
                <Ionicons name="calendar-outline" size={16} color={COLORS.gray} />
                <Text style={styles.detailText}>{delivery.date}</Text>
              </View>
              <View style={styles.detailItem}>
                <Ionicons name="barbell-outline" size={16} color={COLORS.gray} />
                <Text style={styles.detailText}>{delivery.weight}</Text>
              </View>
              <View style={styles.detailItem}>
                <Ionicons name="cash-outline" size={16} color={COLORS.gray} />
                <Text style={styles.detailText}>{delivery.price}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Add Button */}
      <TouchableOpacity style={styles.fab}>
        <LinearGradient
          colors={[COLORS.primary, COLORS.darkRed]}
          style={styles.fabGradient}
        >
          <Ionicons name="add" size={28} color={COLORS.white} />
        </LinearGradient>
      </TouchableOpacity>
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
    paddingBottom: 20,
    paddingHorizontal: SIZES.padding,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    ...FONTS.h3,
    color: COLORS.white,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    ...FONTS.body2,
    color: COLORS.black,
  },
  filtersContainer: {
    paddingVertical: 15,
    paddingHorizontal: SIZES.padding,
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
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: SIZES.padding,
    paddingBottom: 100,
  },
  deliveryCard: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    padding: 15,
    marginBottom: 15,
    ...SHADOWS.medium,
  },
  deliveryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  deliveryIdContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deliveryId: {
    ...FONTS.body1,
    fontWeight: '600',
    marginRight: 10,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  statusText: {
    ...FONTS.body3,
    fontWeight: '500',
    marginLeft: 4,
  },
  routeContainer: {
    marginBottom: 15,
  },
  routePoint: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  routeDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  routeInfo: {
    flex: 1,
  },
  routeLabel: {
    ...FONTS.body3,
    color: COLORS.gray,
  },
  routeLocation: {
    ...FONTS.body2,
    fontWeight: '600',
    marginTop: 2,
  },
  routeLine: {
    width: 2,
    height: 20,
    backgroundColor: COLORS.lightGray,
    marginLeft: 5,
    marginVertical: 4,
  },
  deliveryDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    ...FONTS.body3,
    color: COLORS.gray,
    marginLeft: 6,
  },
  fab: {
    position: 'absolute',
    bottom: 90,
    right: 20,
    borderRadius: 30,
    ...SHADOWS.dark,
  },
  fabGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default DeliveriesScreen;
