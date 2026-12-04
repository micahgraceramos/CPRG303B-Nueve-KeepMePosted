import { useState } from "react";
import { Link } from "expo-router";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { supabase } from "../supabase";
import { useTheme } from "../context/ThemeContext";
import {
  signInSchema,
  SignInFormData,
} from "../schemas/authSchema";

const SignIn = () => {
  const { colours } = useTheme();
  const [errorMessage, setErrorMessage] = useState("");

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: SignInFormData) => {
    setErrorMessage("");

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });

      if (error) {
        setErrorMessage(error.message);
      }
    } catch {
      setErrorMessage("Unable to sign in. Please try again.");
    }
  };

  const disabled = isSubmitting || !isValid;

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: colours.background },
      ]}
    >
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <Text
            style={[styles.appName, { color: colours.primaryDark }]}
          >
            KeepMePosted
          </Text>

          <Text style={[styles.title, { color: colours.text }]}>
            Welcome back!
          </Text>

          <Text style={[styles.subtitle, { color: colours.muted }]}>
            Sign in to stay on top of your tasks.
          </Text>

          <View style={styles.form}>
            <Text style={[styles.label, { color: colours.text }]}>
              Email
            </Text>

            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: colours.surface,
                      color: colours.text,
                      borderColor: errors.email
                        ? colours.alert
                        : colours.inputBorder,
                    },
                  ]}
                  placeholder="Enter your email"
                  placeholderTextColor={colours.muted}
                  accessibilityLabel="Email"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                />
              )}
            />

            {errors.email && (
              <Text style={[styles.error, { color: colours.alert }]}>
                {errors.email.message}
              </Text>
            )}

            <Text style={[styles.label, { color: colours.text }]}>
              Password
            </Text>

            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: colours.surface,
                      color: colours.text,
                      borderColor: errors.password
                        ? colours.alert
                        : colours.inputBorder,
                    },
                  ]}
                  placeholder="Enter your password"
                  placeholderTextColor={colours.muted}
                  accessibilityLabel="Password"
                  secureTextEntry
                  autoCapitalize="none"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                />
              )}
            />

            {errors.password && (
              <Text style={[styles.error, { color: colours.alert }]}>
                {errors.password.message}
              </Text>
            )}

            {errorMessage !== "" && (
              <View
                style={[
                  styles.errorBox,
                  {
                    backgroundColor: colours.alertBackground,
                    borderColor: colours.alertBorder,
                  },
                ]}
              >
                <Text
                  accessibilityRole="alert"
                  style={{ color: colours.alert }}
                >
                  {errorMessage}
                </Text>
              </View>
            )}

            <Pressable
              accessibilityRole="button"
              accessibilityState={{ disabled }}
              disabled={disabled}
              onPress={handleSubmit(onSubmit)}
              style={[
                styles.button,
                {
                  backgroundColor: disabled
                    ? colours.primaryDisabled
                    : colours.primary,
                },
              ]}
            >
              {isSubmitting ? (
                <ActivityIndicator color={colours.onPrimary} />
              ) : (
                <Text
                  style={[
                    styles.buttonText,
                    { color: colours.onPrimary },
                  ]}
                >
                  Sign In
                </Text>
              )}
            </Pressable>

            <View style={styles.footer}>
              <Text style={{ color: colours.muted }}>
                Don't have an account?
              </Text>

              <Link
                href="/sign-up"
                style={[styles.link, { color: colours.link }]}
              >
                Sign Up
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignIn;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
  },
  appName: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    marginBottom: 28,
  },
  form: {
    gap: 10,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    marginTop: 6,
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  error: {
    fontSize: 13,
  },
  errorBox: {
    padding: 12,
    borderWidth: 1,
    borderRadius: 12,
  },
  button: {
    minHeight: 52,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "700",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 5,
    marginTop: 10,
  },
  link: {
    fontSize: 15,
    fontWeight: "600",
    paddingVertical: 12,
  },
});