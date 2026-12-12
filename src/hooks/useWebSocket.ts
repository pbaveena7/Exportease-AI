import { useEffect } from 'react';
import { wsService, WebSocketListener } from '@/services/websocket.service';

export function useWebSocket(path: string, onMessage?: WebSocketListener) {
  useEffect(() => {
    if (path) {
      wsService.connect(path);
    }

    let unsubscribe: (() => void) | undefined;
    if (onMessage) {
      unsubscribe = wsService.subscribe(onMessage);
    }

    return () => {
      if (unsubscribe) unsubscribe();
      wsService.disconnect();
    };
  }, [path, onMessage]);

  return {
    sendMessage: (data: any) => wsService.send(data),
  };
}
