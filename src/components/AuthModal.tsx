import React, { useState } from 'react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogOverlay,
    DialogPortal,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlusCircle, MinusCircle, Phone, UserCircleIcon } from 'lucide-react';
import { Textarea } from './ui/textarea';

interface PhoneNumber {
    number: string;
    isPrimary: boolean;
}

interface AuthModalProps {
    children: React.ReactNode;
}

export function AuthModal({ children }: AuthModalProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [phoneNumbers, setPhoneNumbers] = useState<PhoneNumber[]>([
        { number: '', isPrimary: true },
    ]);
    const [activeTab, setActiveTab] = useState<'sign-in' | 'sign-up'>('sign-in');

    const addPhoneNumber = () => {
        if (phoneNumbers.length < 6) {
            setPhoneNumbers([...phoneNumbers, { number: '', isPrimary: false }]);
        }
    };

    const removePhoneNumber = (index: number) => {
        if (phoneNumbers.length > 1 && !phoneNumbers[index].isPrimary) {
            setPhoneNumbers(phoneNumbers.filter((_, i) => i !== index));
        }
    };

    const handlePhoneNumberChange = (index: number, value: string) => {
        const newPhoneNumbers = [...phoneNumbers];
        newPhoneNumbers[index].number = value;
        setPhoneNumbers(newPhoneNumbers);
    };

    const handleSignUp = (e: React.FormEvent) => {
        e.preventDefault();
        // Implement sign-up logic here
        console.log('Sign up');
    };

    const handleSignIn = (e: React.FormEvent) => {
        e.preventDefault();
        // Implement sign-in logic here
        console.log('Sign in');
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>{children}</DialogTrigger>

            <DialogPortal>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Authentication</DialogTitle>
                        <DialogDescription>
                            Sign in to your account or create a new one.
                        </DialogDescription>
                    </DialogHeader>
                    <Tabs
                        value={activeTab}
                        onValueChange={(value) => setActiveTab(value as 'sign-in' | 'sign-up')}
                    >
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="sign-in">Sign In</TabsTrigger>
                            <TabsTrigger value="sign-up">Sign Up</TabsTrigger>
                        </TabsList>
                        <TabsContent value="sign-in">
                            <form onSubmit={handleSignIn} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="signin-phone">Phone Number</Label>
                                    <Input
                                        id="signin-phone"
                                        type="tel"
                                        placeholder="Enter your primary phone number"
                                        required
                                    />
                                </div>
                                <Button type="submit" className="w-full">
                                    Sign In
                                </Button>
                            </form>
                        </TabsContent>
                        <TabsContent value="sign-up">
                            <form onSubmit={handleSignUp} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Name</Label>
                                    <Input id="name" placeholder="Enter your name" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="address">Address</Label>
                                    <Input id="address" placeholder="Enter your address" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="address-description">Address Description</Label>
                                    <Textarea
                                        id="address-description"
                                        placeholder="Describe your address"
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Phone Numbers</Label>
                                    {phoneNumbers.map((phone, index) => (
                                        <div key={index} className="flex items-center space-x-2">
                                            <Input
                                                type="tel"
                                                placeholder={
                                                    phone.isPrimary
                                                        ? 'Primary phone number'
                                                        : `Additional phone number ${index}`
                                                }
                                                value={phone.number}
                                                onChange={(e) =>
                                                    handlePhoneNumberChange(index, e.target.value)
                                                }
                                                required={phone.isPrimary}
                                            />
                                            {phone.isPrimary ? (
                                                <Phone className="w-5 h-5 text-primary" />
                                            ) : (
                                                <Button
                                                    type="button"
                                                    variant="secondary"
                                                    size="icon"
                                                    onClick={() => removePhoneNumber(index)}
                                                >
                                                    <MinusCircle className="text-red-600 w-5 h-5" />
                                                </Button>
                                            )}
                                        </div>
                                    ))}
                                    {phoneNumbers.length < 5 && (
                                        <Button
                                            type="button"
                                            variant="secondary"
                                            size="sm"
                                            className="mt-2"
                                            onClick={addPhoneNumber}
                                        >
                                            <PlusCircle className="w-4 h-4 mr-2" />
                                            Add Phone Number
                                        </Button>
                                    )}
                                </div>
                                <Button type="submit" className="w-full">
                                    Sign Up
                                </Button>
                            </form>
                        </TabsContent>
                    </Tabs>
                </DialogContent>
            </DialogPortal>
        </Dialog>
    );
}
