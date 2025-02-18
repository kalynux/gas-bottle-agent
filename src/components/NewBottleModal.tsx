'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
// import { Calendar } from "@/components/ui/calendar"
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

interface GasBottle {
    id: string;
    size: string;
    brand: string;
    type: string;
    lastRefillDate: Date;
    image: string;
}

interface NewGasBottleFormProps {
    children: React.ReactNode;
    isEditing?: boolean;
    initialData?: GasBottle | null;
    onAction: (gasBottle: GasBottle) => void;
}

// Mock data for selections
const types = ['LPG', 'Natural Gas', 'Propane'];
const brandsByType: any = {
    LPG: ['Brand A', 'Brand B'],
    'Natural Gas': ['Brand C', 'Brand D'],
    Propane: ['Brand E', 'Brand F'],
};
const sizesByBrand: any = {
    'Brand A': ['Small', 'Medium', 'Large'],
    'Brand B': ['Medium', 'Large', 'Extra Large'],
    'Brand C': ['Small', 'Large'],
    'Brand D': ['Medium', 'Extra Large'],
    'Brand E': ['Small', 'Medium'],
    'Brand F': ['Large', 'Extra Large'],
};

export default function NewGasBottleForm({
    isEditing = false,
    initialData = null,
    children,
    onAction,
}: NewGasBottleFormProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState<GasBottle>({
        id: '',
        size: '',
        brand: '',
        type: '',
        lastRefillDate: new Date(),
        image: '',
    });

    useEffect(() => {
        if (isEditing && initialData) {
            setFormData(initialData);
        }
    }, [isEditing, initialData]);

    const handleChange = (field: keyof GasBottle, value: string | Date) => {
        setFormData((prev) => ({ ...prev, [field]: value }));

        if (field === 'type') {
            setFormData((prev) => ({ ...prev, brand: '', size: '' }));
        } else if (field === 'brand') {
            setFormData((prev) => ({ ...prev, size: '' }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        onAction(formData);
        setIsOpen(false);
        // Here you would typically send the data to your backend
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                {children}
                {/* <Button>{isEditing ? 'Edit Gas Bottle' : 'Add New Gas Bottle'}</Button> */}
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>
                        {isEditing ? 'Edit Gas Bottle' : 'Add New Gas Bottle'}
                    </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <Label htmlFor="type">Type</Label>
                        <Select
                            value={formData.type}
                            onValueChange={(value) => handleChange('type', value)}
                            disabled={isEditing}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                                {types.map((type) => (
                                    <SelectItem key={type} value={type}>
                                        {type}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div>
                        <Label htmlFor="brand">Brand</Label>
                        <Select
                            value={formData.brand}
                            onValueChange={(value) => handleChange('brand', value)}
                            disabled={!formData.type || isEditing}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select brand" />
                            </SelectTrigger>
                            <SelectContent>
                                {formData.type &&
                                    brandsByType[formData.type].map((brand: string) => (
                                        <SelectItem key={brand} value={brand}>
                                            {brand}
                                        </SelectItem>
                                    ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div>
                        <Label htmlFor="size">Size</Label>
                        <Select
                            value={formData.size}
                            onValueChange={(value) => handleChange('size', value)}
                            disabled={!formData.brand || isEditing}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select size" />
                            </SelectTrigger>
                            <SelectContent>
                                {formData.brand &&
                                    sizesByBrand[formData.brand].map((size: string) => (
                                        <SelectItem key={size} value={size}>
                                            {size}
                                        </SelectItem>
                                    ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* <div>
            <Label htmlFor="lastRefillDate">Last Refill Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={`w-full justify-start text-left font-normal ${
                    !formData.lastRefillDate && "text-muted-foreground"
                  }`}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {formData.lastRefillDate ? format(formData.lastRefillDate, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={formData.lastRefillDate}
                  onSelect={(date) => date && handleChange('lastRefillDate', date)}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div> */}

                    <div>
                        <Label htmlFor="image">Image URL</Label>
                        <Input
                            id="image"
                            value={formData.image}
                            onChange={(e) => handleChange('image', e.target.value)}
                            placeholder="Enter image URL"
                        />
                    </div>

                    <Button type="submit" className="w-full">
                        {isEditing ? 'Update Gas Bottle' : 'Add Gas Bottle'}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}
