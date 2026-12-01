'use client';

import { useSyncExternalStore } from 'react';

const emptySubscribe = () => () => {};

function useCurrentDate(): string {
  return useSyncExternalStore(
    emptySubscribe,
    () =>
      new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
    () => ''
  );
}

export default function CurrentDateLabel({
  className,
}: {
  className?: string;
}) {
  const currentDate = useCurrentDate();

  return (
    <time className={className}>{currentDate || 'Sunday Service'}</time>
  );
}
