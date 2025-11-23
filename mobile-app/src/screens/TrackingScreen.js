import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  StatusBar,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../constants/theme';

const { width, height } = Dimensions.get('window');

const TrackingScreen = () => {
  const [trackingId, setTrackingId] = useState('');

  const trackingData = {
    id: '#12346',
    status: 'in-transit',
    from: 'Toshkent',
    to: 'Samarqand',
    driver: 'Rustam Alimov',
    driverPhone: '+998 90 123 45 67',
    vehicle: 'Isuzu NPR 75L',
    plateNumber: '01 A 234 BA',
    estimatedTime: '2 soat 30 daqiqa',
    distance: '270 km',
    progress: 65,
  };

  const timeline = [
    {
      status: 'completed',
      title: 'Yuk qabul qilindi',
      location: 'Toshkent, Yakkasaroy',
      time: 'Bugun, 08:30',
      icon: 'checkmark-circle',
    },
    {
      status: 'completed',
      title: "Yo'lga chiqdi",
      location: 'Toshkent - Samarqand M39',
      time: 'Bugun, 09:00',
      icon: 'car',
    },
    {
      status: 'active',
      title: 'Hozirda yo\'lda',
      location: 'Jizzax viloyati',
      time: 'Bugun, 11:45',
      icon: 'navigate-circle',
    },
    {
      status: 'pending',
      title: 'Yetkaziladi',
      location: 'Samarqand, Registon',
      time: 'Bugun, 14:00 (taxminiy)',
      icon: 'flag',
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header with Map */}
      <View style={styles.mapContainer}>
        {/* Map Placeholder */}
        <View style={styles.mapPlaceholder}>
          <Ionicons name="map" size={48} color={COLORS.gray} />
          <Text style={styles.mapText}>Xarita joylashuvi</Text>
        </View>

        {/* Overlay Controls */}
        <LinearGradient
          colors={['rgba(0,0,0,0.6)', 'transparent']}
          style={styles.mapOverlay}
        >
          <View style={styles.mapHeader}>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="arrow-back" size={24} color={COLORS.white} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="share-outline" size={24} color={COLORS.white} />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Live Location Badge */}
        <View style={styles.liveLocationBadge}>
          <View style={styles.liveDot} />
          <Text style={styles.liveText}>Jonli kuzatuv</Text>
        </View>
      </View>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        {/* Tracking Search */}
        <View style={styles.searchCard}>
          <Text style={styles.searchLabel}>Yukni kuzatish</Text>
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Yuk ID raqamini kiriting"
              placeholderTextColor={COLORS.gray}
              value={trackingId}
              onChangeText={setTrackingId}
            />
            <TouchableOpacity style={styles.searchButton}>
              <LinearGradient
                colors={[COLORS.primary, COLORS.darkRed]}
                style={styles.searchButtonGradient}
              >
                <Ionicons name="search" size={20} color={COLORS.white} />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        {/* Delivery Status Card */}
        <View style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <View>
              <Text style={styles.statusId}>{trackingData.id}</Text>
              <Text style={styles.statusRoute}>
                {trackingData.from} → {trackingData.to}
              </Text>
            </View>
            <View
              style={[styles.statusBadge, { backgroundColor: COLORS.info + '20' }]}
            >
              <Ionicons name="car" size={16} color={COLORS.info} />
              <Text style={[styles.statusBadgeText, { color: COLORS.info }]}>
                Yo'lda
              </Text>
            </View>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <LinearGradient
                colors={[COLORS.primary, COLORS.lightRed]}
                style={[styles.progressFill, { width: `${trackingData.progress}%` }]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              />
            </View>
            <Text style={styles.progressText}>{trackingData.progress}% bajarildi</Text>
          </View>

          {/* Estimate Info */}
          <View style={styles.estimateContainer}>
            <View style={styles.estimateItem}>
              <Ionicons name="time-outline" size={20} color={COLORS.primary} />
              <View style={styles.estimateInfo}>
                <Text style={styles.estimateLabel}>Taxminiy vaqt</Text>
                <Text style={styles.estimateValue}>{trackingData.estimatedTime}</Text>
              </View>
            </View>
            <View style={styles.estimateItem}>
              <Ionicons name="navigate-outline" size={20} color={COLORS.primary} />
              <View style={styles.estimateInfo}>
                <Text style={styles.estimateLabel}>Masofa</Text>
                <Text style={styles.estimateValue}>{trackingData.distance}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Driver Info */}
        <View style={styles.driverCard}>
          <Text style={styles.sectionTitle}>Haydovchi</Text>
          <View style={styles.driverInfo}>
            <View style={styles.driverAvatar}>
              <Ionicons name="person" size={28} color={COLORS.white} />
            </View>
            <View style={styles.driverDetails}>
              <Text style={styles.driverName}>{trackingData.driver}</Text>
              <Text style={styles.driverPhone}>{trackingData.driverPhone}</Text>
              <Text style={styles.vehicleInfo}>
                {trackingData.vehicle} • {trackingData.plateNumber}
              </Text>
            </View>
            <View style={styles.driverActions}>
              <TouchableOpacity style={styles.actionIcon}>
                <Ionicons name="call" size={24} color={COLORS.success} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionIcon}>
                <Ionicons name="chatbubble" size={24} color={COLORS.info} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Timeline */}
        <View style={styles.timelineCard}>
          <Text style={styles.sectionTitle}>Yuk holati</Text>
          {timeline.map((item, index) => (
            <View key={index} style={styles.timelineItem}>
              <View style={styles.timelineLeft}>
                <View
                  style={[
                    styles.timelineIcon,
                    {
                      backgroundColor:
                        item.status === 'completed'
                          ? COLORS.success + '20'
                          : item.status === 'active'
                          ? COLORS.info + '20'
                          : COLORS.gray + '20',
                    },
                  ]}
                >
                  <Ionicons
                    name={item.icon}
                    size={20}
                    color={
                      item.status === 'completed'
                        ? COLORS.success
                        : item.status === 'active'
                        ? COLORS.info
                        : COLORS.gray
                    }
                  />
                </View>
                {index < timeline.length - 1 && <View style={styles.timelineLine} />}
              </View>
              <View style={styles.timelineContent}>
                <Text
                  style={[
                    styles.timelineTitle,
                    item.status === 'active' && styles.timelineTitleActive,
                  ]}
                >
                  {item.title}
                </Text>
                <Text style={styles.timelineLocation}>{item.location}</Text>
                <Text style={styles.timelineTime}>{item.time}</Text>
              </View>
            </View>
          ))}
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
  mapContainer: {
    height: height * 0.35,
    position: 'relative',
  },
  mapPlaceholder: {
    flex: 1,
    backgroundColor: COLORS.darkGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapText: {
    ...FONTS.body2,
    color: COLORS.white,
    marginTop: 10,
  },
  mapOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingTop: 50,
    paddingHorizontal: SIZES.padding,
  },
  mapHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  liveLocationBadge: {
    position: 'absolute',
    top: 110,
    left: SIZES.padding,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    ...SHADOWS.medium,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.success,
    marginRight: 6,
  },
  liveText: {
    ...FONTS.body3,
    fontWeight: '600',
    color: COLORS.success,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 100,
  },
  searchCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: SIZES.padding,
    marginTop: -30,
    borderRadius: SIZES.radius,
    padding: 15,
    ...SHADOWS.dark,
  },
  searchLabel: {
    ...FONTS.body2,
    fontWeight: '600',
    marginBottom: 10,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: SIZES.radius,
    padding: 12,
    ...FONTS.body2,
    marginRight: 10,
  },
  searchButton: {
    borderRadius: SIZES.radius,
    overflow: 'hidden',
  },
  searchButtonGradient: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: SIZES.padding,
    marginTop: 15,
    borderRadius: SIZES.radius,
    padding: 15,
    ...SHADOWS.light,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  statusId: {
    ...FONTS.h4,
    fontWeight: '600',
  },
  statusRoute: {
    ...FONTS.body2,
    color: COLORS.gray,
    marginTop: 4,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  statusBadgeText: {
    ...FONTS.body3,
    fontWeight: '500',
    marginLeft: 4,
  },
  progressContainer: {
    marginBottom: 15,
  },
  progressBar: {
    height: 8,
    backgroundColor: COLORS.lightGray,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    ...FONTS.body3,
    color: COLORS.gray,
    textAlign: 'center',
  },
  estimateContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
  },
  estimateItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  estimateInfo: {
    marginLeft: 10,
  },
  estimateLabel: {
    ...FONTS.body3,
    color: COLORS.gray,
  },
  estimateValue: {
    ...FONTS.body2,
    fontWeight: '600',
    marginTop: 2,
  },
  driverCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: SIZES.padding,
    marginTop: 15,
    borderRadius: SIZES.radius,
    padding: 15,
    ...SHADOWS.light,
  },
  sectionTitle: {
    ...FONTS.body1,
    fontWeight: '600',
    marginBottom: 15,
  },
  driverInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  driverAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  driverDetails: {
    flex: 1,
  },
  driverName: {
    ...FONTS.body2,
    fontWeight: '600',
  },
  driverPhone: {
    ...FONTS.body3,
    color: COLORS.gray,
    marginTop: 2,
  },
  vehicleInfo: {
    ...FONTS.body3,
    color: COLORS.gray,
    marginTop: 2,
  },
  driverActions: {
    flexDirection: 'row',
    gap: 10,
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timelineCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: SIZES.padding,
    marginTop: 15,
    borderRadius: SIZES.radius,
    padding: 15,
    ...SHADOWS.light,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  timelineLeft: {
    alignItems: 'center',
    marginRight: 15,
  },
  timelineIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: COLORS.lightGray,
    marginVertical: 8,
  },
  timelineContent: {
    flex: 1,
    paddingTop: 5,
  },
  timelineTitle: {
    ...FONTS.body2,
    fontWeight: '600',
  },
  timelineTitleActive: {
    color: COLORS.primary,
  },
  timelineLocation: {
    ...FONTS.body3,
    color: COLORS.gray,
    marginTop: 4,
  },
  timelineTime: {
    ...FONTS.body3,
    color: COLORS.gray,
    marginTop: 2,
  },
});

export default TrackingScreen;
