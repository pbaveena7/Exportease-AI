import { useState, useEffect, useCallback, useRef } from 'react';
import { WSAgentEvent } from '@/types';
import { wsService } from '@/services/websocket.service';

export const useAgentSocket = (projectId: string) => {
  const [events, setEvents] = useState<WSAgentEvent[]>([]);
  const [connectionStatus, setConnectionStatus] = useState<'CONNECTING' | 'CONNECTED' | 'DISCONNECTED'>('CONNECTING');
  
  // Ref for deduplication
  const eventIds = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (!projectId) return;

    setConnectionStatus('CONNECTING');
    
    // Subscribe to incoming messages
    const unsubscribe = wsService.subscribe((event: any) => {
      // In a real app we'd get a proper message type, e.g. { type: 'agent_event', data: WSAgentEvent }
      // For this implementation, we assume the raw event matches WSAgentEvent
      const wsEvent = event as WSAgentEvent;
      
      if (!wsEvent || !wsEvent.id || !wsEvent.agent) return;
      
      setEvents((prev) => {
        // Prevent strict-mode / dirty network duplicate renders
        if (eventIds.current.has(wsEvent.id)) {
          return prev;
        }
        
        eventIds.current.add(wsEvent.id);
        
        // Ensure chronological ordering in case of out-of-order delivery
        const newEvents = [...prev, wsEvent];
        return newEvents.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
      });
    });

    // Actually connect to the backend
    wsService.connect(`/api/chat?project_id=${projectId}`);
    
    // Simulate connection status (in a full WS service we'd emit status events)
    // For now we assume connected after a brief moment
    const connectTimer = setTimeout(() => setConnectionStatus('CONNECTED'), 500);

    return () => {
      clearTimeout(connectTimer);
      unsubscribe();
      wsService.disconnect();
      setConnectionStatus('DISCONNECTED');
      eventIds.current.clear();
    };
  }, [projectId]);

  const retryConnection = useCallback(() => {
    setConnectionStatus('CONNECTING');
    wsService.connect(`/api/chat?project_id=${projectId}`);
    setTimeout(() => setConnectionStatus('CONNECTED'), 500);
  }, [projectId]);

  return {
    events,
    connectionStatus,
    retryConnection
  };
};
