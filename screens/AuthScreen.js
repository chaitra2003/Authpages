import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Animated,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function AuthScreen() {
  const [activeTab, setActiveTab] = useState('login'); // 'login' or 'register'

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginErrors, setLoginErrors] = useState({});

  // Register form state
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [registerErrors, setRegisterErrors] = useState({});

  // Animate on mount and tab change
  useEffect(() => {
    // Reset animations
    fadeAnim.setValue(0);
    slideAnim.setValue(30);
    scaleAnim.setValue(0.95);

    // Animate form
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 7,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  // Email validation
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Password strength validation
  const validatePassword = (password) => {
    // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
    const minLength = password.length >= 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);

    return {
      isValid: minLength && hasUpperCase && hasLowerCase && hasNumber,
      minLength,
      hasUpperCase,
      hasLowerCase,
      hasNumber,
    };
  };

  // Validate login form
  const validateLogin = () => {
    const errors = {};
    
    if (!loginEmail.trim()) {
      errors.email = 'Email is required';
    } else if (!validateEmail(loginEmail)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!loginPassword || loginPassword.length < 8) {
      errors.password = 'Password is required';
    }

    setLoginErrors(errors);
    const isValid = Object.keys(errors).length === 0;
    return isValid;
  };

  // Validate registration form
  const validateRegister = () => {
    const errors = {};

    if (!registerName.trim()) {
      errors.name = 'Full name is required';
    }

    if (!registerEmail.trim()) {
      errors.email = 'Email is required';
    } else if (!validateEmail(registerEmail)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!registerPassword) {
      errors.password = 'Password is required';
    } else {
      const passwordValidation = validatePassword(registerPassword);
      if (!passwordValidation.isValid) {
        errors.password = 'Password must be at least 8 characters with uppercase, lowercase, and number';
      }
    }

    if (!confirmPassword) {
      errors.confirmPassword = 'Please confirm your password';
    } else if (registerPassword !== confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    setRegisterErrors(errors);
    const isValid = Object.keys(errors).length === 0;
    return isValid;
  };

  // Handle login submission
  const handleLogin = () => {
    const isValid = validateLogin();
    
    if (isValid) {
      // Mock login - simulate API call
      // Use platform-specific alert
      if (Platform.OS === 'web') {
        window.alert(`Login Successful!\nWelcome back! Email: ${loginEmail}`);
        setLoginEmail('');
        setLoginPassword('');
        setLoginErrors({});
      } else {
        Alert.alert(
          'Login Successful',
          `Welcome back! Email: ${loginEmail}`,
          [
            {
              text: 'OK',
              onPress: () => {
                // Reset form after alert is dismissed
                setLoginEmail('');
                setLoginPassword('');
                setLoginErrors({});
              }
            }
          ]
        );
      }
    }
  };

  // Handle registration submission
  const handleRegister = () => {
    const isValid = validateRegister();
    
    if (isValid) {
      // Mock registration - simulate API call
      // Use platform-specific alert
      if (Platform.OS === 'web') {
        window.alert(`Registration Successful!\nAccount created for ${registerName}!\nEmail: ${registerEmail}`);
        setRegisterName('');
        setRegisterEmail('');
        setRegisterPassword('');
        setConfirmPassword('');
        setRegisterErrors({});
        setActiveTab('login');
      } else {
        Alert.alert(
          'Registration Successful',
          `Account created for ${registerName}!\nEmail: ${registerEmail}`,
          [
            {
              text: 'OK',
              onPress: () => {
                // Reset form after alert is dismissed
                setRegisterName('');
                setRegisterEmail('');
                setRegisterPassword('');
                setConfirmPassword('');
                setRegisterErrors({});
                // Switch to login tab after successful registration
                setActiveTab('login');
              }
            }
          ]
        );
      }
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Tab Switcher */}
        <Animated.View
          style={[
            styles.tabContainerWrapper,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'login' && styles.activeTab]}
            onPress={() => {
              setActiveTab('login');
              setLoginErrors({});
            }}
          >
            <Text style={[styles.tabText, activeTab === 'login' && styles.activeTabText]}>
              Login
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'register' && styles.activeTab]}
            onPress={() => {
              setActiveTab('register');
              setRegisterErrors({});
            }}
          >
            <Text style={[styles.tabText, activeTab === 'register' && styles.activeTabText]}>
              Register
            </Text>
          </TouchableOpacity>
        </View>
        </Animated.View>

        {/* Login Form */}
        {activeTab === 'login' && (
          <Animated.View
            style={[
              styles.formContainer,
              {
                opacity: fadeAnim,
                transform: [
                  { translateY: slideAnim },
                  { scale: scaleAnim },
                ],
              },
            ]}
          >
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>Sign in to continue</Text>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email</Text>
              <View style={[styles.inputWrapper, loginErrors.email && styles.inputWrapperError]}>
                <MaterialIcons name="email" size={20} color={loginErrors.email ? "#dc3545" : "#666"} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Enter your email"
                  placeholderTextColor="#999"
                  value={loginEmail}
                  onChangeText={(text) => {
                    setLoginEmail(text);
                    if (loginErrors.email) {
                      setLoginErrors({ ...loginErrors, email: '' });
                    }
                  }}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                />
              </View>
              {loginErrors.email && (
                <Text style={styles.errorText}>{loginErrors.email}</Text>
              )}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Password</Text>
              <View style={[styles.inputWrapper, loginErrors.password && styles.inputWrapperError]}>
                <MaterialIcons name="lock" size={20} color={loginErrors.password ? "#dc3545" : "#666"} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Enter your password"
                  placeholderTextColor="#999"
                  value={loginPassword}
                  onChangeText={(text) => {
                    setLoginPassword(text);
                    if (loginErrors.password) {
                      setLoginErrors({ ...loginErrors, password: '' });
                    }
                  }}
                  secureTextEntry
                  autoCapitalize="none"
                />
              </View>
              {loginErrors.password && (
                <Text style={styles.errorText}>{loginErrors.password}</Text>
              )}
            </View>

            <TouchableOpacity style={styles.button} onPress={handleLogin}>
              <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>
          </Animated.View>
        )}

        {/* Registration Form */}
        {activeTab === 'register' && (
          <Animated.View
            style={[
              styles.formContainer,
              {
                opacity: fadeAnim,
                transform: [
                  { translateY: slideAnim },
                  { scale: scaleAnim },
                ],
              },
            ]}
          >
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Sign up to get started</Text>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Full Name</Text>
              <View style={[styles.inputWrapper, registerErrors.name && styles.inputWrapperError]}>
                <MaterialIcons name="person" size={20} color={registerErrors.name ? "#dc3545" : "#666"} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Enter your full name"
                  placeholderTextColor="#999"
                  value={registerName}
                  onChangeText={(text) => {
                    setRegisterName(text);
                    if (registerErrors.name) {
                      setRegisterErrors({ ...registerErrors, name: '' });
                    }
                  }}
                  autoCapitalize="words"
                />
              </View>
              {registerErrors.name && (
                <Text style={styles.errorText}>{registerErrors.name}</Text>
              )}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email</Text>
              <View style={[styles.inputWrapper, registerErrors.email && styles.inputWrapperError]}>
                <MaterialIcons name="email" size={20} color={registerErrors.email ? "#dc3545" : "#666"} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Enter your email"
                  placeholderTextColor="#999"
                  value={registerEmail}
                  onChangeText={(text) => {
                    setRegisterEmail(text);
                    if (registerErrors.email) {
                      setRegisterErrors({ ...registerErrors, email: '' });
                    }
                  }}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                />
              </View>
              {registerErrors.email && (
                <Text style={styles.errorText}>{registerErrors.email}</Text>
              )}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Password</Text>
              <View style={[styles.inputWrapper, registerErrors.password && styles.inputWrapperError]}>
                <MaterialIcons name="lock" size={20} color={registerErrors.password ? "#dc3545" : "#666"} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Create a password"
                  placeholderTextColor="#999"
                  value={registerPassword}
                  onChangeText={(text) => {
                    setRegisterPassword(text);
                    if (registerErrors.password) {
                      setRegisterErrors({ ...registerErrors, password: '' });
                    }
                  }}
                  secureTextEntry
                  autoCapitalize="none"
                />
              </View>
              {registerErrors.password && (
                <Text style={styles.errorText}>{registerErrors.password}</Text>
              )}
              {registerPassword.length > 0 && !registerErrors.password && (
                <View style={styles.passwordHint}>
                  <Text style={styles.passwordHintText}>
                    Must contain: 8+ characters, uppercase, lowercase, and number
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Confirm Password</Text>
              <View style={[styles.inputWrapper, registerErrors.confirmPassword && styles.inputWrapperError]}>
                <MaterialIcons name="lock-outline" size={20} color={registerErrors.confirmPassword ? "#dc3545" : "#666"} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Confirm your password"
                  placeholderTextColor="#999"
                  value={confirmPassword}
                  onChangeText={(text) => {
                    setConfirmPassword(text);
                    if (registerErrors.confirmPassword) {
                      setRegisterErrors({ ...registerErrors, confirmPassword: '' });
                    }
                  }}
                  secureTextEntry
                  autoCapitalize="none"
                />
              </View>
              {registerErrors.confirmPassword && (
                <Text style={styles.errorText}>{registerErrors.confirmPassword}</Text>
              )}
            </View>

            <TouchableOpacity style={styles.button} onPress={handleRegister}>
              <Text style={styles.buttonText}>Sign Up</Text>
            </TouchableOpacity>
          </Animated.View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 40,
  },
  tabContainerWrapper: {
    marginBottom: 30,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: '#007bff',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  activeTabText: {
    color: '#fff',
  },
  formContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 24,
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#dee2e6',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  inputIcon: {
    marginLeft: 14,
    marginRight: 8,
  },
  input: {
    flex: 1,
    padding: 14,
    paddingLeft: 0,
    fontSize: 16,
    color: '#212529',
  },
  inputWrapperError: {
    borderColor: '#dc3545',
    borderWidth: 2,
  },
  errorText: {
    color: '#dc3545',
    fontSize: 12,
    marginTop: 6,
  },
  passwordHint: {
    marginTop: 6,
  },
  passwordHintText: {
    color: '#6c757d',
    fontSize: 12,
  },
  button: {
    backgroundColor: '#007bff',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#007bff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
