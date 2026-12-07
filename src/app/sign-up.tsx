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
  signUpSchema,
  SignUpFormData,
} from "../schemas/authSchema";

const SignUp = () => {
  const { colours } = useTheme();
  const [errorMessage, setErrorMessage] = useState("");
  const [checkEmail, setCheckEmail] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState("");

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (form: SignUpFormData) => {
    setErrorMessage("");

    try {
      const { data, error } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
      });

      if (error) {
        setErrorMessage(error.message);
        return;
      }

      if (!data.session) {
        setRegisteredEmail(form.email);
        setCheckEmail(true);
      }
    } catch {
      setErrorMessage(
        "Unable to create your account. Please try again."
      );
    }
  };

  const disabled = isSubmitting || !isValid;

  if (checkEmail) {
    return (
      <SafeAreaView
        style={[
          styles.container,
          { backgroundColor: colours.background },
        ]}
      >
        <View style={styles.content}>
          <Text
            style={[
              styles.appName,
              { color: colours.primaryDark },
            ]}
          >
            KeepMePosted
          </Text>

          <Text
            style={[styles.title, { color: colours.text }]}
          >
            Check your email!
          </Text>

          <Text
            style={[styles.subtitle, { color: colours.muted }]}
          >
            We sent a confirmation link to {registeredEmail}.
            Please verify your email before signing in.
          </Text>

          <Link
            href="/sign-in"
            replace
            style={[styles.link, { color: colours.link }]}
          >
            Back to Sign In
          </Link>
        </View>
      </SafeAreaView>
    );
  }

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
            style={[
              styles.appName,
              { color: colours.primaryDark },
            ]}
          >
            KeepMePosted
          </Text>

          <Text
            style={[styles.title, { color: colours.text }]}
          >
            Create your account
          </Text>

          <Text
            style={[styles.subtitle, { color: colours.muted }]}
          >
            Start organizing your student life.
          </Text>

          <View style={styles.form}>
            {(
              [
                {
                  name: "email",
                  label: "Email",
                  placeholder: "Enter your email",
                },
                {
                  name: "password",
                  label: "Password",
                  placeholder: "Create a password",
                },
                {
                  name: "confirmPassword",
                  label: "Confirm Password",
                  placeholder: "Confirm your password",
                },
              ] as const
            ).map((item) => (
              <View key={item.name} style={styles.field}>
                <Text
                  style={[
                    styles.label,
                    { color: colours.text },
                  ]}
                >
                  {item.label}
                </Text>

                <Controller
                  control={control}
                  name={item.name}
                  render={({
                    field: { onChange, onBlur, value },
                  }) => (
                    <TextInput
                      style={[
                        styles.input,
                        {
                          backgroundColor: colours.surface,
                          color: colours.text,
                          borderColor: errors[item.name]
                            ? colours.alert
                            : colours.inputBorder,
                        },
                      ]}
                      placeholder={item.placeholder}
                      placeholderTextColor={colours.muted}
                      accessibilityLabel={item.label}
                      keyboardType={
                        item.name === "email"
                          ? "email-address"
                          : "default"
                      }
                      secureTextEntry={item.name !== "email"}
                      autoCapitalize="none"
                      autoCorrect={false}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                    />
                  )}
                />

                {errors[item.name] && (
                  <Text
                    style={[
                      styles.error,
                      { color: colours.alert },
                    ]}
                  >
                    {errors[item.name]?.message}
                  </Text>
                )}
              </View>
            ))}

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
                  Create Account
                </Text>
              )}
            </Pressable>

            <View style={styles.footer}>
              <Text style={{ color: colours.muted }}>
                Already have an account?
              </Text>

              <Link
                href="/sign-in"
                replace
                style={[styles.link, { color: colours.link }]}
              >
                Sign In
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignUp;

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
    lineHeight: 22,
    marginBottom: 28,
  },
  form: {
    gap: 14,
  },
  field: {
    gap: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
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