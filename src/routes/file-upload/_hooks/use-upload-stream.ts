import { useEffect, useRef, useState, useCallback } from "react";

export interface UseUploadStreamOptions {
  url?: string;
  enabled?: boolean;
  onMessage?: (data: string) => void;
  onComplete?: () => void;
  onError?: (event: Event) => void;
}

export interface UseUploadStreamReturn {
  close: () => void;
  isConnected: boolean;
  isComplete: boolean;
  lastData: string | null;
}

/**
 * Checks whether an incoming SSE message indicates the backend stream has finished.
 */
function isCompletionMessage(data: string): boolean {
  if (!data) return false;
  const trimmed = data.trim();

  // Common plain text completion tokens
  if (
    trimmed === "end_of_stream" ||
    trimmed === '"end_of_stream"' ||
    trimmed === "[DONE]" ||
    trimmed === "done" ||
    trimmed === "close" ||
    trimmed.toLowerCase() === "end_of_stream"
  ) {
    return true;
  }

  // Common JSON completion payloads: e.g. {"status": "completed"} or {"done": true}
  try {
    const parsed = JSON.parse(trimmed) as Record<string, unknown>;
    if (typeof parsed === "object" && parsed !== null) {
      if (
        parsed.event === "close" ||
        parsed.event === "done" ||
        parsed.event === "end" ||
        parsed.status === "completed" ||
        parsed.status === "done" ||
        parsed.data === "end_of_stream" ||
        parsed.done === true ||
        parsed.is_done === true
      ) {
        return true;
      }
    }
  } catch {
    // Not JSON, ignore
  }

  return false;
}

export function useUploadStream({
  url = "http://localhost:8000/api/v1/test/stream",
  enabled = true,
  onMessage,
  onComplete,
  onError,
}: UseUploadStreamOptions = {}): UseUploadStreamReturn {
  const [isConnected, setIsConnected] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [lastData, setLastData] = useState<string | null>(null);

  const eventSourceRef = useRef<EventSource | null>(null);
  const hasConnectedRef = useRef(false);
  const isCompletedRef = useRef(false);

  const close = useCallback(() => {
    if (eventSourceRef.current) {
      if (eventSourceRef.current.readyState !== EventSource.CLOSED) {
        console.log("🛑 Closing SSE connection permanently.");
        eventSourceRef.current.close();
      }
      eventSourceRef.current = null;
    }
    setIsConnected(false);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    hasConnectedRef.current = false;
    isCompletedRef.current = false;
    setIsComplete(false);

    const eventSource = new EventSource(url);
    eventSourceRef.current = eventSource;

    const handleStreamComplete = (reason: string) => {
      if (isCompletedRef.current) return;
      isCompletedRef.current = true;
      setIsComplete(true);
      console.log(`🛑 Server completed work (${reason}). Closing EventSource.`);
      close();
      onComplete?.();
    };

    // 1. Connection opened
    eventSource.onopen = () => {
      console.log("🟢 SSE Opened");
      hasConnectedRef.current = true;
      setIsConnected(true);
    };

    // 2. Standard "message" event listener
    const handleMessage = (event: MessageEvent) => {
      const data = String(event.data);
      console.log("📩 Data:", data);
      setLastData(data);
      onMessage?.(data);

      if (isCompletionMessage(data)) {
        handleStreamComplete("received completion token in message");
      }
    };
    eventSource.addEventListener("message", handleMessage);

    // 3. Custom server event listeners that signal end of stream
    const handleCloseEvent = (event: MessageEvent) => {
      const data = String(event.data);
      console.log("🛑 Server emitted 'close' event:", data);
      handleStreamComplete("server emitted 'close' event");
    };

    const handleDoneEvent = (event: MessageEvent) => {
      const data = String(event.data);
      console.log("🛑 Server emitted 'done' event:", data);
      handleStreamComplete("server emitted 'done' event");
    };

    const handleEndEvent = (event: MessageEvent) => {
      const data = String(event.data);
      console.log("🛑 Server emitted 'end' event:", data);
      handleStreamComplete("server emitted 'end' event");
    };

    eventSource.addEventListener("close", handleCloseEvent);
    eventSource.addEventListener("done", handleDoneEvent);
    eventSource.addEventListener("end", handleEndEvent);

    // 4. Error / Connection dropped handler
    eventSource.onerror = (error) => {
      console.log("⚠️ EventSource encountered an error or dropped connection.", error);
      onError?.(error);

      // In browser EventSource spec:
      // When the backend finishes sending data and closes the HTTP connection,
      // the browser triggers onerror and enters readyState === CONNECTING (0) to retry.
      // If we already completed or were connected, close immediately to stop reconnect loop!
      if (isCompletedRef.current || hasConnectedRef.current) {
        handleStreamComplete("server closed the HTTP response");
      } else if (eventSource.readyState === EventSource.CLOSED) {
        close();
      }
    };

    return () => {
      console.log("🧹 Cleanup on unmount");
      eventSource.removeEventListener("message", handleMessage);
      eventSource.removeEventListener("close", handleCloseEvent);
      eventSource.removeEventListener("done", handleDoneEvent);
      eventSource.removeEventListener("end", handleEndEvent);
      if (eventSource.readyState !== EventSource.CLOSED) {
        eventSource.close();
      }
      eventSourceRef.current = null;
      setIsConnected(false);
    };
  }, [url, enabled, close, onMessage, onComplete, onError]);

  return {
    close,
    isConnected,
    isComplete,
    lastData,
  };
}

