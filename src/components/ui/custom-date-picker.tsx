'use client';

import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import { format, min } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';
import 'react-datepicker/dist/react-datepicker.css';
import { cn } from '@/lib/utils';

interface CustomDatePickerProps {
    minDate: string | number | Date;
    onChange: (dateString: string | number | Date) => void;
    className?: string;
    value?: string | undefined;
}

export default function CustomDatePicker({
    minDate,
    onChange,
    className,
    value,
}: CustomDatePickerProps) {
    const [selectedDate, setSelectedDate] = useState<Date | null>(value ? new Date(value) : null);

    const CustomInput = React.forwardRef<HTMLDivElement, { value?: string; onClick?: () => void }>(
        ({ value, onClick }, ref) => (
            <div
                className={cn(
                    'flex gap-3 w-100% items-center border border-input rounded-md p-2 bg-background text-sm ring-offset-background',
                    'focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2',
                    'hover:cursor-pointer',
                    className
                )}
                onClick={onClick}
                ref={ref}
            >
                <span
                    className={`flex-grow ${
                        selectedDate ? 'text-gray-900 dark:text-white' : 'text-gray-400'
                    }`}
                >
                    {selectedDate ? format(selectedDate, 'MMMM d, yyyy') : 'Select a date'}
                </span>
                <CalendarIcon className="w-5 h-5 text-gray-400" />
            </div>
        )
    );

    return (
        <DatePicker
            className="w-full"
            selected={selectedDate}
            onChange={(date: Date | null) => {
                setSelectedDate(date);
                date && onChange(date.toDateString());
            }}
            value={value}
            customInput={<CustomInput />}
            dateFormat="MMMM d, yyyy"
            id="date-picker"
            minDate={new Date(minDate)}
        />
    );
}
