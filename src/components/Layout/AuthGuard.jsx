"use client";

import axios from "axios";
import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AuthGuard({ children }) {
  const { data, status, update } = useSession();
  const router = useRouter();
  //console.log("Status:", status);
  //console.log("data:", data);
  

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/auth");
    }
  }, [status, router]);
  
  // if session user is no longer active logout
  // if (data?.user) {
  //   const userStillActive = async () => {
  //     try {
  //       const response = await axios.get(`/api/usersBO/${data.user.id}`)
  //       //console.log("Response: ",response);
  //       if (!response.data.response) {
  //         signOut();
  //       }
  //       //console.log("data:", data);
  //     } catch (error) {
  //       console.error(error);
  //     } finally {
  //       console.log("Request completed");
  //     }
  //   }
  //   userStillActive();
  // }

  if (status === "loading" || status === "unauthenticated") {
    return <p>A carregar...</p>;
  }

  return children;
}