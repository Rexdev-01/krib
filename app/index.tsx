// ✅

import { Redirect } from "expo-router"
import { useAuth } from "@clerk/clerk-expo"

export default function Home() {
  const { isSignedIn, isLoaded } = useAuth()

  if (!isLoaded) return null

  if (isSignedIn) return <Redirect href="/(root)/(tabs)" />
  
  return <Redirect href="/(Auth)/sign-up" />
}