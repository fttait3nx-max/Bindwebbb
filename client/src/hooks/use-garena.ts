import { useMutation, useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { z } from "zod";
import { BruteForceStatus } from "@shared/schema";

// Input schema for the hook
const hookInputSchema = api.garena.getBindInfo.input;
type HookInput = z.infer<typeof hookInputSchema>;

export function useGetBindInfo() {
  return useMutation({
    mutationFn: async (data: HookInput) => {
      // Validate input before making request
      const validated = hookInputSchema.parse(data);
      
      // Build URL with query parameters for GET request
      const url = `${api.garena.getBindInfo.path}?access_token=${encodeURIComponent(validated.access_token)}`;
      
      const res = await fetch(url, {
        method: api.garena.getBindInfo.method,
        credentials: "include",
      });

      if (!res.ok) {
        // Try to parse structured error
        try {
          const errorData = await res.json();
          // Check if it matches our error schema 400 or 500
          if (errorData.error) throw new Error(errorData.error);
        } catch (e) {
          // If json parse fails or no error field, throw generic or status text
          if (e instanceof Error && e.message !== "Unexpected end of JSON input") {
            throw e;
          }
        }
        throw new Error(`Request failed with status ${res.status}`);
      }

      const raw = await res.json();
      return api.garena.getBindInfo.responses[200].parse(raw);
    },
  });
}

export function useSendCode() {
  return useMutation({
    mutationFn: async (data: z.infer<typeof api.garena.sendCode.input>) => {
      const res = await fetch(api.garena.sendCode.path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(await res.text());
      return res.json();
    },
  });
}

export function useChangeEmail() {
  return useMutation({
    mutationFn: async (data: z.infer<typeof api.garena.changeEmail.input>) => {
      const res = await fetch(api.garena.changeEmail.path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(await res.text());
      return res.json();
    },
  });
}

export function useCancelRequest() {
  return useMutation({
    mutationFn: async (data: z.infer<typeof api.garena.cancelRequest.input>) => {
      const res = await fetch(api.garena.cancelRequest.path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(await res.text());
      return res.json();
    },
  });
}

export function useGetPlatforms() {
  return useMutation({
    mutationFn: async (data: z.infer<typeof api.garena.getPlatforms.input>) => {
      const url = `${api.garena.getPlatforms.path}?access_token=${encodeURIComponent(data.access_token)}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(await res.text());
      return res.json();
    },
  });
}

export function useVerifyIdentity() {
  return useMutation({
    mutationFn: async (data: z.infer<typeof api.garena.verifyIdentity.input>) => {
      const res = await fetch(api.garena.verifyIdentity.path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(await res.text());
      return res.json();
    },
  });
}

export function useUnbindIdentity() {
  return useMutation({
    mutationFn: async (data: z.infer<typeof api.garena.unbindIdentity.input>) => {
      const res = await fetch(api.garena.unbindIdentity.path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(await res.text());
      return res.json();
    },
  });
}

export function useStartBruteForce() {
  return useMutation({
    mutationFn: async (data: z.infer<typeof api.garena.startBruteForce.input>) => {
      const res = await fetch(api.garena.startBruteForce.path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(await res.text());
      return res.json();
    },
  });
}

export function useStopBruteForce() {
  return useMutation({
    mutationFn: async () => {
      const res = await fetch(api.garena.stopBruteForce.path, {
        method: 'POST',
      });
      if (!res.ok) throw new Error(await res.text());
      return res.json();
    },
  });
}

export function useBruteForceStatus() {
  return useQuery<BruteForceStatus>({
    queryKey: [api.garena.getBruteForceStatus.path],
    refetchInterval: (query) => {
      return query.state.data?.isRunning ? 1000 : false;
    }
  });
}
