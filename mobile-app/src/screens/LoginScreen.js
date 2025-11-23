import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../constants/theme';

const LoginScreen = ({ navigation }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const formatPhoneNumber = (text) => {
    const numbers = text.replace(/\D/g, '');
    let formatted = numbers.substring(0, 2);
    if (numbers.length > 2) {
      formatted += ' ' + numbers.substring(2, 5);
    }
    if (numbers.length > 5) {
      formatted += ' ' + numbers.substring(5, 7);
    }
    if (numbers.length > 7) {
      formatted += ' ' + numbers.substring(7, 9);
    }
    return formatted;
  };

  const handlePhoneChange = (text) => {
    setPhone(formatPhoneNumber(text));
  };

  const handleLogin = () => {
    // Validate and login
    navigation.navigate('Main');
  };

  const handleRegister = () => {
    if (password !== confirmPassword) {
      alert('Parollar mos kelmadi!');
      return;
    }
    // Register user
    setIsLogin(true);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header with Gradient */}
        <LinearGradient
          colors={[COLORS.primary, COLORS.darkRed]}
          style={styles.header}
        >
          <View style={styles.logoContainer}>
            <View style={styles.logoCircle}>
              <Ionicons name="cube" size={32} color={COLORS.primary} />
            </View>
            <Text style={styles.logoText}>Logistika</Text>
          </View>
          <Text style={styles.headerTitle}>
            Yuk tashishni avtomatlashtirilgan boshqaruvi
          </Text>
          <Text style={styles.headerSubtitle}>
            Yuklaringizni samarali boshqarish va harakatini kuzatish
          </Text>
        </LinearGradient>

        {/* Form Container */}
        <View style={styles.formContainer}>
          {/* Tabs */}
          <View style={styles.tabs}>
            <TouchableOpacity
              style={[styles.tab, isLogin && styles.activeTab]}
              onPress={() => setIsLogin(true)}
            >
              <Text style={[styles.tabText, isLogin && styles.activeTabText]}>
                Kirish
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, !isLogin && styles.activeTab]}
              onPress={() => setIsLogin(false)}
            >
              <Text style={[styles.tabText, !isLogin && styles.activeTabText]}>
                Ro'yxatdan o'tish
              </Text>
            </TouchableOpacity>
          </View>

          {/* Login Form */}
          {isLogin ? (
            <View style={styles.form}>
              <Text style={styles.formTitle}>Hisobingizga kiring</Text>
              <Text style={styles.formSubtitle}>
                Logistika tizimiga kirish uchun ma'lumotlaringizni kiriting
              </Text>

              {/* Phone Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Telefon raqam</Text>
                <View style={styles.phoneInputContainer}>
                  <View style={styles.phonePrefix}>
                    <Text style={styles.phonePrefixText}>+998</Text>
                  </View>
                  <TextInput
                    style={styles.phoneInput}
                    placeholder="90 123 45 67"
                    placeholderTextColor={COLORS.gray}
                    value={phone}
                    onChangeText={handlePhoneChange}
                    keyboardType="phone-pad"
                    maxLength={12}
                  />
                </View>
              </View>

              {/* Password Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Parol</Text>
                <View style={styles.passwordContainer}>
                  <TextInput
                    style={styles.passwordInput}
                    placeholder="Parolingiz"
                    placeholderTextColor={COLORS.gray}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                  />
                  <TouchableOpacity
                    style={styles.eyeIcon}
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    <Ionicons
                      name={showPassword ? 'eye-off' : 'eye'}
                      size={20}
                      color={COLORS.gray}
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Remember & Forgot */}
              <View style={styles.formOptions}>
                <TouchableOpacity
                  style={styles.rememberMe}
                  onPress={() => setRememberMe(!rememberMe)}
                >
                  <Ionicons
                    name={rememberMe ? 'checkbox' : 'square-outline'}
                    size={20}
                    color={COLORS.primary}
                  />
                  <Text style={styles.rememberMeText}>Eslab qolish</Text>
                </TouchableOpacity>
                <TouchableOpacity>
                  <Text style={styles.forgotPassword}>Parolni unutdingizmi?</Text>
                </TouchableOpacity>
              </View>

              {/* Login Button */}
              <TouchableOpacity onPress={handleLogin}>
                <LinearGradient
                  colors={[COLORS.primary, COLORS.darkRed]}
                  style={styles.button}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  <Text style={styles.buttonText}>Tizimga kirish</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          ) : (
            // Register Form
            <View style={styles.form}>
              <Text style={styles.formTitle}>Yangi hisob yarating</Text>
              <Text style={styles.formSubtitle}>
                Logistika tizimidan foydalanish uchun ro'yxatdan o'ting
              </Text>

              {/* Name Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Ism Familiya</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Ism va familiyangiz"
                  placeholderTextColor={COLORS.gray}
                  value={name}
                  onChangeText={setName}
                />
              </View>

              {/* Phone Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Telefon raqam</Text>
                <View style={styles.phoneInputContainer}>
                  <View style={styles.phonePrefix}>
                    <Text style={styles.phonePrefixText}>+998</Text>
                  </View>
                  <TextInput
                    style={styles.phoneInput}
                    placeholder="90 123 45 67"
                    placeholderTextColor={COLORS.gray}
                    value={phone}
                    onChangeText={handlePhoneChange}
                    keyboardType="phone-pad"
                    maxLength={12}
                  />
                </View>
              </View>

              {/* Password Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Parol</Text>
                <View style={styles.passwordContainer}>
                  <TextInput
                    style={styles.passwordInput}
                    placeholder="Kamida 8 ta belgi"
                    placeholderTextColor={COLORS.gray}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                  />
                  <TouchableOpacity
                    style={styles.eyeIcon}
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    <Ionicons
                      name={showPassword ? 'eye-off' : 'eye'}
                      size={20}
                      color={COLORS.gray}
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Confirm Password Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Parolni tasdiqlash</Text>
                <View style={styles.passwordContainer}>
                  <TextInput
                    style={styles.passwordInput}
                    placeholder="Parolni takrorlang"
                    placeholderTextColor={COLORS.gray}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry={!showConfirmPassword}
                  />
                  <TouchableOpacity
                    style={styles.eyeIcon}
                    onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    <Ionicons
                      name={showConfirmPassword ? 'eye-off' : 'eye'}
                      size={20}
                      color={COLORS.gray}
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Register Button */}
              <TouchableOpacity onPress={handleRegister}>
                <LinearGradient
                  colors={[COLORS.primary, COLORS.darkRed]}
                  style={styles.button}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  <Text style={styles.buttonText}>Hisob yaratish</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.lightGray,
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: SIZES.padding,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  logoCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  logoText: {
    ...FONTS.h2,
    color: COLORS.white,
  },
  headerTitle: {
    ...FONTS.h3,
    color: COLORS.white,
    marginBottom: 10,
  },
  headerSubtitle: {
    ...FONTS.body2,
    color: COLORS.white,
    opacity: 0.9,
  },
  formContainer: {
    backgroundColor: COLORS.white,
    marginTop: -20,
    marginHorizontal: SIZES.padding,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    ...SHADOWS.medium,
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 3,
    borderBottomColor: COLORS.primary,
  },
  tabText: {
    ...FONTS.body1,
    color: COLORS.gray,
  },
  activeTabText: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  form: {
    marginTop: 10,
  },
  formTitle: {
    ...FONTS.h3,
    marginBottom: 8,
  },
  formSubtitle: {
    ...FONTS.body2,
    color: COLORS.gray,
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    ...FONTS.body2,
    fontWeight: '500',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: SIZES.radius,
    padding: 15,
    ...FONTS.body1,
  },
  phoneInputContainer: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: SIZES.radius,
    overflow: 'hidden',
  },
  phonePrefix: {
    backgroundColor: COLORS.lightGray,
    paddingHorizontal: 15,
    justifyContent: 'center',
    borderRightWidth: 1,
    borderRightColor: COLORS.lightGray,
  },
  phonePrefixText: {
    ...FONTS.body1,
    fontWeight: '500',
  },
  phoneInput: {
    flex: 1,
    padding: 15,
    ...FONTS.body1,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: SIZES.radius,
  },
  passwordInput: {
    flex: 1,
    padding: 15,
    ...FONTS.body1,
  },
  eyeIcon: {
    padding: 15,
  },
  formOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  rememberMe: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rememberMeText: {
    ...FONTS.body2,
    marginLeft: 8,
  },
  forgotPassword: {
    ...FONTS.body2,
    color: COLORS.primary,
    fontWeight: '500',
  },
  button: {
    padding: 16,
    borderRadius: SIZES.radius,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    ...FONTS.body1,
    color: COLORS.white,
    fontWeight: '600',
  },
});

export default LoginScreen;
