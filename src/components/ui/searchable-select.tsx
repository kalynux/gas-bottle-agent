'use client';

import React, { useState } from 'react';
import { Combobox } from '@headlessui/react';
import { CheckIcon, ChevronsUpDownIcon as ChevronUpDownIcon } from 'lucide-react';

interface SearchableSelectProps<T> {
    items: T[];
    displayFields: (keyof T)[];
    onSelect: (item: T | null) => void;
    placeholder?: string;
    renderItem: (item: T) => React.ReactNode;
    displayValue: (item: T | null) => string;
    value?: T | null;
    disabled?: Boolean;
}

export default function SearchableSelect<T extends object>({
    items,
    displayFields,
    onSelect,
    placeholder = 'Select an item...',
    renderItem,
    value,
    displayValue,
    disabled = false,
}: SearchableSelectProps<T>) {
    const [selectedItem, setSelectedItem] = useState<T | null>(null);
    const [query, setQuery] = useState('');

    const filteredItems =
        query === ''
            ? items
            : items.filter((item) => {
                  const displayValue = displayFields
                      .map((field) => String(item[field]).toLowerCase())
                      .join(' ');
                  return displayValue.includes(query.toLowerCase());
              });

    return (
        <Combobox
            disabled={!!disabled}
            value={selectedItem || value}
            onChange={(item) => {
                setSelectedItem(item);
                onSelect(item);
            }}
        >
            <div className="relative mt-1">
                <Combobox.Button className="relative w-full cursor-default overflow-hidden rounded-md border border-input bg-background text-left shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:text-sm">
                    <Combobox.Input
                        className="w-full border-none pr-10 text-sm leading-5 outline-none bg-transparent text-gray-900 dark:text-white text-foreground focus:ring-0"
                        displayValue={displayValue}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder={placeholder}
                    />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-2 bg-transparent">
                        <ChevronUpDownIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
                    </div>
                </Combobox.Button>
                <Combobox.Options className="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-popover py-1 text-base shadow-md ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
                    {filteredItems.length === 0 && query !== '' ? (
                        <div className="relative cursor-default select-none py-2 px-4 text-popover-foreground">
                            Nothing found.
                        </div>
                    ) : (
                        filteredItems.map((item, index) => (
                            <Combobox.Option
                                key={index}
                                className={({ active }) =>
                                    `relative cursor-default select-none py-2 pl-10 pr-4 ${
                                        active
                                            ? 'bg-accent text-accent-foreground'
                                            : 'text-popover-foreground'
                                    }`
                                }
                                value={item}
                            >
                                {({ selected, active }) => (
                                    <>
                                        {renderItem(item)}
                                        {selected ? (
                                            <span
                                                className={`absolute inset-y-0 left-0 flex items-center pl-3 ${
                                                    active
                                                        ? 'text-accent-foreground'
                                                        : 'text-foreground'
                                                }`}
                                            >
                                                <CheckIcon className="h-5 w-5" aria-hidden="true" />
                                            </span>
                                        ) : null}
                                    </>
                                )}
                            </Combobox.Option>
                        ))
                    )}
                </Combobox.Options>
            </div>
        </Combobox>
    );
}
