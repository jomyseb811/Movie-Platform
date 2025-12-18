import { StyleSheet, Text, View, Image, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { icons } from '@/constants/icons'

const profile = () => {
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    memberSince: 'January 2023',
    favoriteGenre: 'Action',
    moviesWatched: 128,
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Profile Header */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Image style={styles.avatar} source={icons.person} />
        </View>
        <Text style={styles.userName}>{user.name}</Text>
        <Text style={styles.userEmail}>{user.email}</Text>
      </View>

      {/* Stats Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Stats</Text>
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{user.moviesWatched}</Text>
            <Text style={styles.statLabel}>Movies Watched</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>24</Text>
            <Text style={styles.statLabel}>Hours Watched</Text>
          </View>
        </View>
      </View>

      {/* Preferences Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.preferenceItem}>
          <Text style={styles.preferenceLabel}>Favorite Genre</Text>
          <Text style={styles.preferenceValue}>{user.favoriteGenre}</Text>
        </View>
        <View style={styles.preferenceItem}>
          <Text style={styles.preferenceLabel}>Member Since</Text>
          <Text style={styles.preferenceValue}>{user.memberSince}</Text>
        </View>
      </View>

      {/* Settings Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Settings</Text>
        <View style={styles.settingItem}>
          <Text style={styles.settingText}>Account Settings</Text>
          <Image source={icons.arrow} style={[styles.settingIcon, {transform: [{rotate: '180deg'}]}]} />
        </View>
        <View style={styles.settingItem}>
          <Text style={styles.settingText}>Notification Preferences</Text>
          <Image source={icons.arrow} style={[styles.settingIcon, {transform: [{rotate: '180deg'}]}]} />
        </View>
        <View style={styles.settingItem}>
          <Text style={styles.settingText}>Privacy Settings</Text>
          <Image source={icons.arrow} style={[styles.settingIcon, {transform: [{rotate: '180deg'}]}]} />
        </View>
      </View>

      {/* Logout Button */}
      <View style={styles.logoutSection}>
        <Text style={styles.logoutButton}>Logout</Text>
      </View>
    </ScrollView>
  )
}

export default profile

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  contentContainer: {
    paddingBottom: 50,
  },
  header: {
    alignItems: 'center',
    paddingTop: 30,
    paddingBottom: 20,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#1F2937',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatar: {
    width: 50,
    height: 50,
    tintColor: '#fff',
  },
  userName: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  userEmail: {
    color: '#9CA3AF',
    fontSize: 16,
  },
  section: {
    backgroundColor: '#1F2937',
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 8,
    padding: 20,
  },
  sectionTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  statLabel: {
    color: '#9CA3AF',
    fontSize: 14,
  },
  preferenceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
  },
  preferenceLabel: {
    color: '#D1D5DB',
    fontSize: 16,
  },
  preferenceValue: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
  },
  settingText: {
    color: 'white',
    fontSize: 16,
  },
  settingIcon: {
    width: 20,
    height: 20,
    tintColor: '#9CA3AF',
  },
  logoutSection: {
    alignItems: 'center',
    marginTop: 20,
  },
  logoutButton: {
    color: '#EF4444',
    fontSize: 18,
    fontWeight: 'bold',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderWidth: 1,
    borderColor: '#EF4444',
    borderRadius: 8,
  },
})