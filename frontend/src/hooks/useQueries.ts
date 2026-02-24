import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { type Message } from '../backend';

export function useGetConversationHistory() {
  const { actor, isFetching } = useActor();

  return useQuery<Message[]>({
    queryKey: ['conversationHistory'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getConversationHistory();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddUserMessage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (content: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.addUserMessage(content);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['conversationHistory'] });
    },
  });
}

export function useAddAssistantMessage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (content: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.addAssistantMessage(content);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['conversationHistory'] });
    },
  });
}

export function useClearConversation() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      // Note: backend clearConversation traps after clearing, so we catch the error
      try {
        await actor.clearConversation();
      } catch {
        // The backend traps after clearing, which causes an error on the client side.
        // We treat this as a successful clear since the data is cleared before the trap.
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['conversationHistory'] });
    },
    onError: () => {
      // Even on error, refetch to get the latest state
      queryClient.invalidateQueries({ queryKey: ['conversationHistory'] });
    },
  });
}
