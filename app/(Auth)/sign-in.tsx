// import { View, Text } from 'react-native'
// import React from 'react'
// import { SafeAreaView } from 'react-native-safe-area-context'

// export default function SignIn() {
//   return (
//     <SafeAreaView className="flex-1 items-center justify-center">
//     <View>
//       <Text className="text-black text-2xl">SignIN</Text>
//     </View>
//     </SafeAreaView>
//   )
// }

import { View, Text, ScrollView, Image, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native'
import React, { useState } from 'react'
import {  useAuth, useSignIn } from "@clerk/clerk-expo"
import { useRouter , Redirect } from 'expo-router'


export default function SignIn() {
  const { signIn, isLoaded, setActive } = useSignIn()
  const { isSignedIn } = useAuth()
  const router = useRouter()
// Yeh add kar states mein
const [pendingVerification, setPendingVerification] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [code, setCode] = useState("")
  const [errors, setErrors] = useState("")
  const [isLoading, setLoading] = useState(false)

    if (isSignedIn) {
      return <Redirect href="/" />
  }




  // const onSignInPress = async () => {
  //   if (!isLoaded) return;
  //   if (!email || !password ) {
  //     setErrors("Please fill all fields")
  //     return
  //   }

  //   setLoading(true);

  //   try {
  //     const SignInAttempt = await signIn.create ({
  //       identifier: email,
  //       password: password
  //     });

  //     if (SignInAttempt.status === "complete") {
  //     console.log("Login successful");

  //   } catch (err) {
  //     console.log(JSON.stringify(err, null, 2));
  //     setErrors(err.errors?.[0]?.message || "invalid code");
  //   } finally {
  //     setLoading(false);
  //   }
  // };
//   const onSignInPress = async () => {
//   if (!isLoaded) return;

//   if (!email || !password) {
//     setErrors("Please fill all fields");
//     return;
//   }

//   setLoading(true);

//   try {
//     const signInAttempt = await signIn.create({
//       identifier: email,
//       password,
//     });

//     if (signInAttempt.status === "complete") {      // Session activate karo
//         await setActive({ session: signInAttempt.createdSessionId });
//         // Ab navigate karo
//         router.replace("/");
//       } else{
//         // Agar aur steps hain (rare)
//     console.log("Full result:", JSON.stringify(signInAttempt, null, 2));
//     console.log("Missing fields:", signInAttempt?.status);
//     console.log("Unverified:", signInAttempt?.status);
//         console.log("Pending steps:", signInAttempt?.status);
//       }
//       } else if (signIn.status === "needs_second_factor") {
//   await signIn.mfa.sendPhoneCode();

// } else if (signIn.status === "needs_client_trust") {

//   const emailCodeFactor = signIn.supportedSecondFactors.find(
//     (factor) => factor.strategy === "email_code",
//   );

//   if (emailCodeFactor) {
//     await signIn.mfa.sendEmailCode();
//   }

// } else {
//   console.error("Sign-in attempt not complete:", signIn);
// }
      
      

//   } catch (err: any) {
//     console.log(JSON.stringify(err, null, 2));
//     setErrors(err.errors?.[0]?.message || "Login failed");
//   } finally {
//     setLoading(false);
//   }
// };

const onSignInPress = async () => {
  if (!isLoaded) return;

  if (!email || !password) {
    setErrors("Please fill all fields");
    return;
  }

  setLoading(true);

  try {
    const signInAttempt = await signIn.create({
      identifier: email,
      password,
    });

    if (signInAttempt.status === "complete") {
      await setActive({ session: signInAttempt.createdSessionId });
      router.replace("/");
    } else if (signInAttempt.status === "needs_second_factor") {
      await signInAttempt.prepareSecondFactor({ strategy: "email_code" });
      // yahan OTP screen pe navigate karo
    } else {
      console.error("Unhandled status:", signInAttempt.status);
    }

  } catch (err: any) {
    console.log(JSON.stringify(err, null, 2));
    setErrors(err.errors?.[0]?.message || "Login failed");
  } finally {
    setLoading(false);
  }
};


  const onVerifyPress = async () => {
    if (!signIn || !setActive) return;

    setLoading(true)

    try {
      const result = await signIn?.attemptSecondFactor({ 
  strategy: "email_code", 
  code 
});

      if (result?.status === "complete") {
        // Session activate karo
        await setActive({ session: result.createdSessionId });
        // Ab navigate karo
        router.replace("/");
      } else {
        // Agar aur steps hain (rare)
    console.log("Full result:", JSON.stringify(result, null, 2));
        console.log("Pending steps:", result?.status);
      }
    } catch (err: any) {
      setErrors(err.errors?.[0]?.message || "Verification failed");

    }
    finally {
      setLoading(false)
    }  };


  if (signIn?.status === "needs_second_factor") {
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
          <TouchableOpacity onPress={() => signIn.prepareSecondFactor({ strategy: "email_code" })}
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
          Welcome back
        </Text>

        <Text className="text-gray-500 mb-5">
          Sign in to your account
        </Text>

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
          onPress={onSignInPress}
          disabled={isLoading}
          className="bg-blue-600 w-full py-4 rounded-xl  items-center mb-4"
        >
          {isLoading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white text-lg font-semibold">
              Sign in
            </Text>
          )}

        </TouchableOpacity>
        <View className="flex-row gap-1">
          <Text className="text-gray-500">
            don&apos;t have an account?
          </Text>
          <TouchableOpacity onPress={() => router.push("/sign-up")}>
            <Text className="text-blue-600 font-semibold">
              Sign Up
            </Text>
          </TouchableOpacity>
        </View>
        <View nativeID="Clerk-captcha" />

      </View>
    </ScrollView>

  )

}
