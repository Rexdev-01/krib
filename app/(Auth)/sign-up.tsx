import { View, Text, ScrollView, Image, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native'
import React, { useState } from 'react'
import { useSignUp, useAuth } from "@clerk/clerk-expo"
import { useRouter } from 'expo-router'



export default function Signup() {
  const { signUp, isLoaded, setActive } = useSignUp()
  const { isSignedIn } = useAuth()
  const router = useRouter()

  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [code, setCode] = useState("")
  const [errors, setErrors] = useState("")
  const [isLoading, setLoading] = useState(false)

  if (isSignedIn) {
    router.replace("/")
    return null
  }



  const onSignUpPress = async () => {
    if (!isLoaded) return;
    if (!email || !password || !firstName || !lastName) {
      setErrors("Please fill all fields")
      return
    }

    setLoading(true);

    try {
      await signUp.create({
        emailAddress: email,
        password: password,
        firstName: firstName,
        lastName: lastName // Optional: Add phone number if you want to support phone-based verification
      });

      await signUp.prepareEmailAddressVerification({
        strategy: "email_code",
      });

      console.log("Verification email sent");

    } catch (err: any) {
      console.log(JSON.stringify(err, null, 2));
      setErrors(err.errors?.[0]?.message || "Sign up failed");    } finally {
      setLoading(false);
    }
  };

  const onVerifyPress = async () => {
    if (!signUp || !setActive) return;

    setLoading(true)

    try {
      const result = await signUp?.attemptEmailAddressVerification({ code });

      if (result?.status === "complete") {
        // Session activate karo
        await setActive({ session: result.createdSessionId });
        // Ab navigate karo
        router.replace("/");
      } else {
        // Agar aur steps hain (rare)
    console.log("Full result:", JSON.stringify(result, null, 2));
    console.log("Missing fields:", result?.missingFields);
    console.log("Unverified:", result?.unverifiedFields);
        console.log("Pending steps:", result?.status);
      }
    } catch (err: any) {
      setErrors(err.errors?.[0]?.message || "Verification failed");
      // console.error("Verification error:", err.errors?.[0]?.message);
    }
    finally {
      setLoading(false)
    }
  };


  if (signUp?.unverifiedFields?.includes("email_address")) {
    return (
      <View className="flex-1 items-center justify-center px-6 py-12">

        <Image
          className="w-32 h-16 mb-8"
          source={require("../../assets/images/kribb.png")}
        />

        <Text className="text-3xl font-bold text-gray-800">
          Verify your account
        </Text>

        <Text className="text-gray-500 mb-5">
          we sent an email to {email}
        </Text>

        <TextInput
          className="flex-1 border border-gray-300 rounded-xl px-4 py-3"
          placeholder="Enter the code"
          placeholderTextColor="#9CA3AF"
          value={code}
          onChangeText={setCode}
          autoCapitalize="words"
          keyboardType="number-pad"
        />
        {errors ? (
          <Text className="text-red-500 mb-4">
            {errors}
          </Text>
        ) : null}

        <View className="w-full mb-4">

          <TouchableOpacity
            onPress={onVerifyPress}
            disabled={isLoading}
            className="bg-blue-600 w-full py-4 rounded-xl  items-center mb-4"
          >
            {isLoading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white text-lg font-semibold">
                verify Account
              </Text>
            )}

          </TouchableOpacity>
          <TouchableOpacity onPress={() => signUp.prepareEmailAddressVerification({ strategy: "email_code" })}
            className="mb-4">
            <Text className="text-blue-600 font-semibold">
              Resend Code
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    )
  }
  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      className="bg-white"
      keyboardShouldPersistTaps="handled"
    >
      <View className="flex-1 items-center justify-center px-6 py-12">

        <Image
          className="w-32 h-16 mb-8"
          source={require("../../assets/images/kribb.png")}
        />

        <Text className="text-3xl font-bold text-gray-800">
          Create Account
        </Text>

        <Text className="text-gray-500 mb-5">
          Find your dream home today
        </Text>

        <View className="flex-row gap-3 mb-4">

          <TextInput
            className="flex-1 border border-gray-300 rounded-xl px-4 py-3"
            placeholder="First Name"
            placeholderTextColor="#9CA3AF"
            value={firstName}
            onChangeText={setFirstName}
            autoCapitalize="words"
          />

          <TextInput
            className="flex-1 border border-gray-300 rounded-xl px-4 py-3"
            placeholder="Last Name"
            placeholderTextColor="#9CA3AF"
            value={lastName}
            onChangeText={setLastName}
            autoCapitalize="words"
          />

        </View>

        <TextInput
          className="w-full border border-gray-300 rounded-xl px-4 py-3 mb-4"
          placeholder="Email"
          placeholderTextColor="#9CA3AF"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />



        <TextInput
          className="w-full border border-gray-300 rounded-xl px-4 py-3 mb-4"
          placeholder="Password"
          placeholderTextColor="#9CA3AF"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        {errors ? (
          <Text className="text-red-500 mb-4">
            {errors}
          </Text>
        ) : null}


        <TouchableOpacity
          onPress={onSignUpPress}
          disabled={isLoading}
          className="bg-blue-600 w-full py-4 rounded-xl  items-center mb-4"
        >
          {isLoading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white text-lg font-semibold">
              Sign Up
            </Text>
          )}

        </TouchableOpacity>
        <View className="flex-row gap-1">
          <Text className="text-gray-500">
            Already have an account?
          </Text>
          <TouchableOpacity onPress={() => router.push("/(Auth)/sign-in")}>
            <Text className="text-blue-600 font-semibold">
              Sign In
            </Text>
          </TouchableOpacity>
        </View>
        <View nativeID="Clerk-captcha" />

      </View>
    </ScrollView>

  )

}
