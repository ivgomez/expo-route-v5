import { useAuth } from "@/provider/AuthProvider";
import React from "react";
import { Button, View } from "react-native";

const Page = () => {
  const { signOut } = useAuth();
  return (
    <View>
      <Button title='Sign Out' onPress={signOut} />
    </View>
  );
};

export default Page;
