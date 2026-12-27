'use client';

import { useState, useMemo } from 'react';
import { Calendar, Clock, Video, CheckCircle2, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

const TIME_SLOTS = [
  '10:30 AM IST',
  '12:00 PM IST',
  '03:00 PM IST',
  '05:00 PM IST',
  '06:30 PM IST',
];

interface DiscoveryCallBookingProps {
  selectedSlot: string;
  onSelectSlot: (slot: string) => void;
}

export function DiscoveryCallBooking({ selectedSlot, onSelectSlot }: DiscoveryCallBookingProps) {
  const calUrl = process.env.NEXT_PUBLIC_CAL_URL;

  const upcomingDays = useMemo(() => {
    const days: { label: string; value: string }[] = [];
    const cursor = new Date();
    let added = 0;
    while (added < 5) {
      cursor.setDate(cursor.getDate() + 1);
      // Skip Sunday (0)
      if (cursor.getDay() !== 0) {
        const label = cursor.toLocaleDateString('en-IN', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        });
        days.push({ label, value: label });
        added++;
      }
    }
    return days;
  }, []);

  const [selectedDay, setSelectedDay] = useState(upcomingDays[0]?.value || '');
  const [selectedTime, setSelectedTime] = useState('');

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    onSelectSlot(`${selectedDay} at ${time}`);
  };

  const handleDaySelect = (day: string) => {
    setSelectedDay(day);
    if (selectedTime) {
      onSelectSlot(`${day} at ${selectedTime}`);
    }
  };

  return (
    <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400 mb-1">
            <Video className="w-3.5 h-3.5" />
            Optional: Book Discovery Call
          </span>
          <h3 className="text-base font-bold text-neutral-900 dark:text-white">
            Pick a 20-Min Architecture Slot
          </h3>
        </div>
        {calUrl && (
          <a
            href={calUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline shrink-0"
          >
            Open Cal.com
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>

      <div>
        <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 flex items-center gap-1.5 mb-2.5">
          <Calendar className="w-3.5 h-3.5" />
          Select Date
        </p>
        <div className="flex flex-wrap gap-2">
          {upcomingDays.map(day => (
            <button
              key={day.value}
              type="button"
              onClick={() => handleDaySelect(day.value)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors',
                selectedDay === day.value
                  ? 'bg-brand-600 border-brand-600 text-white'
                  : 'bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:border-brand-500/50'
              )}
            >
              {day.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 flex items-center gap-1.5 mb-2.5">
          <Clock className="w-3.5 h-3.5" />
          Select Time (IST)
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {TIME_SLOTS.map(time => {
            const isSelected = selectedTime === time;
            return (
              <button
                key={time}
                type="button"
                onClick={() => handleTimeSelect(time)}
                className={cn(
                  'px-3 py-2 rounded-lg text-xs font-medium border transition-colors text-center',
                  isSelected
                    ? 'bg-brand-600 border-brand-600 text-white'
                    : 'bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:border-brand-500/50'
                )}
              >
                {time}
              </button>
            );
          })}
        </div>
      </div>

      {selectedSlot && (
        <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 text-xs text-emerald-700 dark:text-emerald-300">
          <span className="flex items-center gap-1.5 font-medium">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            Selected: {selectedSlot}
          </span>
          <button
            type="button"
            onClick={() => {
              setSelectedTime('');
              onSelectSlot('');
            }}
            className="text-neutral-500 hover:text-neutral-900 dark:hover:text-white underline"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
}
