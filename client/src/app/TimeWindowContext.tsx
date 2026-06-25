import { createContext, useContext, useState, ReactNode, useMemo } from 'react';

export type TimeWindow = '1h' | '24h' | '7d';

interface TimeWindowContextType {
  window: TimeWindow;
  setWindow: (w: TimeWindow) => void;
  startTime: number;
  endTime: number;
}

const TimeWindowContext = createContext<TimeWindowContextType | undefined>(undefined);

export function TimeWindowProvider({ children }: { children: ReactNode }) {
  const [window, setWindow] = useState<TimeWindow>('24h');

  const { startTime, endTime } = useMemo(() => {
    const end = Date.now();
    let duration = 24 * 60 * 60 * 1000; // default 24h

    switch (window) {
      case '1h':
        duration = 60 * 60 * 1000;
        break;
      case '24h':
        duration = 24 * 60 * 60 * 1000;
        break;
      case '7d':
        duration = 7 * 24 * 60 * 60 * 1000;
        break;
    }

    return {
      startTime: end - duration,
      endTime: end,
    };
  }, [window]);

  return (
    <TimeWindowContext.Provider value={{ window, setWindow, startTime, endTime }}>
      {children}
    </TimeWindowContext.Provider>
  );
}

export function useTimeWindow() {
  const context = useContext(TimeWindowContext);
  if (context === undefined) {
    throw new Error('useTimeWindow must be used within a TimeWindowProvider');
  }
  return context;
}
