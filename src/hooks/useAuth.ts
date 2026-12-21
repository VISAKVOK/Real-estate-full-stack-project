"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, csrf, type ApiResponse } from "@/lib/api";
import type { User } from "@/types/api";
export function useAuth() {
  const queryClient = useQueryClient();
  const user = useQuery({
    queryKey: ["auth", "me"],
    queryFn: async () =>
      (await api.get<ApiResponse<User>>("/auth/me")).data.data,
    retry: false,
  });
  const logout = useMutation({
    mutationFn: async () => {
      await csrf();
      await api.post("/auth/logout");
    },
    onSuccess: () => queryClient.setQueryData(["auth", "me"], null),
  });
  return {
    user: user.data,
    isLoading: user.isLoading,
    isAuthenticated: !!user.data,
    logout: logout.mutate,
    logoutPending: logout.isPending,
  };
}
