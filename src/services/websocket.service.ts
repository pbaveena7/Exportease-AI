import { ENV } from '@/utils/env';
import { WSAgentEvent } from '@/types/agent.types';

export type WebSocketListener = (event: WSAgentEvent) => void;

export class WebSocketService {
  private socket: WebSocket | null = null;
  private listeners: Set<WebSocketListener> = new Set();
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectTimeout: any = null;
  private currentUrl = '';

  public connect(path: string) {
    this.currentUrl = `${ENV.WS_BASE_URL}${path}`;
    this.disconnect();

    try {
      this.socket = new WebSocket(this.currentUrl);

      this.socket.onopen = () => {
        this.reconnectAttempts = 0;
      };

      this.socket.onmessage = (event) => {
        try {
          const parsedData: WSAgentEvent = JSON.parse(event.data);
          this.listeners.forEach((listener) => listener(parsedData));
        } catch (_err) {
          // invalid json payload
        }
      };

      this.socket.onerror = () => {
        // error event handled by onclose
      };

      this.socket.onclose = () => {
        this.handleReconnect();
      };
    } catch (_e) {
      this.handleReconnect();
    }
  }

  private handleReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      const delay = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 15000);
      this.reconnectTimeout = setTimeout(() => {
        if (this.currentUrl) {
          this.connect(this.currentUrl.replace(ENV.WS_BASE_URL, ''));
        }
      }, delay);
    }
  }

  public subscribe(listener: WebSocketListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public send(data: any) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(data));
    }
  }

  public disconnect() {
    if (this.reconnectTimeout) {
      clearTimeout(this.reconnectTimeout);
      this.reconnectTimeout = null;
    }
    if (this.socket) {
      this.socket.close();
      this.socket = null;
    }
  }
}

export const wsService = new WebSocketService();
