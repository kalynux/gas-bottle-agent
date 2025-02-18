import React, { useState, useEffect } from 'react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { format, addDays, set } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronDown, ChevronUp, ChevronLeft } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useUser } from '@/contexts/UserContext';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from './ui/dropdown-menu';
import CustomDatePicker from './ui/custom-date-picker';
import SearchableSelect from './ui/searchable-select';

interface Store {
    id: string;
    name: string;
    address: string;
    status: string;
}

interface Bottle {
    id: string;
    brand: string;
    type: string;
    size: string;
    price: number;
}

interface RefillReserveModalProps {
    isRefill: boolean;
    bottle: Bottle;
    store?: Store;
    onSubmit: (orderDetails: any) => void;
    children: React.ReactNode;
}

interface DeliveryAgent {
    id: number;
    name: string;
    cost: number;
    speed: string;
}

const agents: DeliveryAgent[] = [
    { id: 1, name: 'My self', cost: 0, speed: '' },
    { id: 2, name: 'Alice Johnson', cost: 65, speed: 'top' },
    { id: 3, name: 'Bob Smith', cost: 76, speed: 'low' },
    { id: 4, name: 'Charlie Brown', cost: 84, speed: 'medium' },
];

const stores: Store[] = [
    { id: '1', name: 'City Gas Emporium', address: '123 Main St, Cityville', status: 'open' },
    { id: '2', name: 'Suburban Gas Hub', address: '456 Oak Ave, Suburbia', status: 'close' },
];

const defaultDeliveryFee: number = 20;

export function RefillReserveModal({
    isRefill,
    bottle,
    store,
    onSubmit,
    children,
}: RefillReserveModalProps) {
    const { user } = useUser();
    let userPhoneNumbers = user ? [user.phone1, ...user.otherPhones] : [];
    const [step, setStep] = useState(1);
    const [selectedStore, setSelectedStore] = useState<Store | undefined>(store);
    const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'delivery'>('delivery');
    const [deliveryDate, setDeliveryDate] = useState<string>('');
    const [deliveryAgent, setDeliveryAgent] = useState<DeliveryAgent | null>(null);
    const [paymentMethod, setPaymentMethod] = useState<string>('mtn');
    const [totalPrice, setTotalPrice] = useState<number>(0);
    const [expandTotal, setExpandTotal] = useState<boolean>(false);
    const [mobilePaymentName, setMobilePaymentName] = useState<string>(user?.name || '');
    const [mobilePaymentPhone, setMobilePaymentPhone] = useState<string>(user?.phone1 || '');
    const [deliveryFee, setDeliveryFee] = useState<number>(defaultDeliveryFee);

    const toggleTotal = () => {
        setExpandTotal(!expandTotal);
    };

    useEffect(() => {
        const minDeliveryDate = addDays(new Date(), 2);
        setDeliveryDate(format(minDeliveryDate, 'yyyy-MM-dd'));
    }, []);

    useEffect(() => {
        let price = bottle.price;
        price += deliveryFee;
        if (paymentMethod === 'mtn' || paymentMethod === 'orange') price += 5;
        setTotalPrice(price);
    }, [deliveryMethod, paymentMethod, deliveryAgent, bottle.price]);

    const handleDeliveryAgentSelected = (selectedAgent: DeliveryAgent | null) => {
        if (selectedAgent) {
            setDeliveryFee(selectedAgent.cost);
            setDeliveryAgent(selectedAgent);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (step === 1) {
            if (!selectedStore || !deliveryMethod || !deliveryDate) {
                alert('Please fill in all required fields before proceeding.');
                return;
            }
            setStep(2);
        } else {
            if (paymentMethod === 'mtn' || paymentMethod === 'orange') {
                if (!mobilePaymentName || !mobilePaymentPhone) {
                    alert('Please provide your name and phone number for mobile payment.');
                    return;
                }
            }
            onSubmit({
                store: selectedStore,
                bottle,
                deliveryMethod,
                deliveryDate,
                deliveryAgent,
                paymentMethod,
                totalPrice,
                mobilePaymentName,
                mobilePaymentPhone,
            });
        }
    };

    const handlePrevious = () => {
        setStep(1);
    };

    return (
        <Dialog>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>
                        {isRefill ? 'Refill Your Bottle' : 'Reserve a Bottle'} - Step {step} of 2
                    </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {step === 1 && (
                        <>
                            <div className="space-y-2">
                                <Label htmlFor="store">Store</Label>

                                <SearchableSelect
                                    items={stores}
                                    displayFields={['name', 'address']}
                                    onSelect={(value) => (value ? setSelectedStore(value) : null)}
                                    placeholder="Select a store..."
                                    renderItem={(store) => (
                                        <div className="flex justify-between items-center w-full">
                                            <div>
                                                <div className="font-medium">{store.name}</div>
                                                <div className="text-sm text-gray-500 text-muted-foreground">
                                                    {store.address}
                                                </div>
                                            </div>
                                            <Badge
                                                variant={
                                                    store.status === 'open' ? 'success' : 'warning'
                                                }
                                                className="text-sm"
                                            >
                                                {store.status}
                                            </Badge>
                                        </div>
                                    )}
                                    displayValue={(item) => (item ? String(item.name) : '')}
                                    value={selectedStore}
                                    disabled={!isRefill}
                                />

                                {/* <Select
                                    value={selectedStore?.id}
                                    onValueChange={(value) =>
                                        setSelectedStore(stores.find((s) => s.id === value))
                                    }
                                    disabled={!isRefill}
                                >
                                    <SelectTrigger id="store">
                                        <SelectValue placeholder="Select a store" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {stores.map((s) => (
                                            <SelectItem key={s.id} value={s.id}>
                                                <div>
                                                    <div>{s.name}</div>
                                                    <div className="text-sm text-gray-500">
                                                        {s.address}
                                                    </div>
                                                </div>
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select> */}
                            </div>

                            <div className="space-y-2">
                                <Label>Bottle Details</Label>
                                <div className="grid grid-cols-3 gap-2">
                                    <Input value={bottle?.brand} readOnly placeholder="Brand" />
                                    <Input value={bottle?.type} readOnly placeholder="Type" />
                                    <Input value={bottle?.size} readOnly placeholder="Size" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label>Delivery Method</Label>
                                <RadioGroup
                                    value={deliveryMethod}
                                    onValueChange={(value: 'pickup' | 'delivery') => {
                                        if (value === 'delivery') {
                                            setDeliveryFee(defaultDeliveryFee);
                                            setPaymentMethod('mtn');
                                        } else {
                                            setDeliveryFee(deliveryAgent?.cost || 0);
                                            setPaymentMethod('cash');
                                        }
                                        setDeliveryMethod(value);
                                    }}
                                >
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="pickup" id="pickup" />
                                        <Label htmlFor="pickup">Pick up</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="delivery" id="delivery" />
                                        <Label htmlFor="delivery">Delivered</Label>
                                    </div>
                                </RadioGroup>
                            </div>

                            {deliveryMethod === 'delivery' ? (
                                <div className="space-y-2 flex flex-col">
                                    <Label htmlFor="deliveryDate">Delivery Date</Label>
                                    <CustomDatePicker
                                        value={deliveryDate}
                                        minDate={format(addDays(new Date(), 2), 'yyyy-MM-dd')}
                                        onChange={(date: string | number | Date) =>
                                            setDeliveryDate(format(date, 'yyyy-MM-dd'))
                                        }
                                    />
                                </div>
                            ) : (
                                <SearchableSelect
                                    items={agents}
                                    displayFields={['name', 'speed', 'cost']}
                                    onSelect={handleDeliveryAgentSelected}
                                    placeholder="Select an agent..."
                                    renderItem={(agent) => (
                                        <div className="flex justify-between items-center w-full">
                                            <span className="font-medium">{agent.name}</span>
                                            <span className="text-sm text-muted-foreground">
                                                {agent.speed} - ${agent.cost}
                                            </span>
                                        </div>
                                    )}
                                    displayValue={(item) =>
                                        item
                                            ? String(
                                                  item.name +
                                                      ', for $' +
                                                      item.cost +
                                                      ' - ' +
                                                      item.speed
                                              )
                                            : ''
                                    }
                                    value={deliveryAgent}
                                />
                            )}
                        </>
                    )}

                    {step === 2 && (
                        <>
                            <div className="space-y-2">
                                <Label>Payment Method</Label>
                                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="cash" id="cash" />
                                        <Label htmlFor="cash">
                                            Cash on{' '}
                                            {deliveryMethod === 'pickup' ? 'Pickup' : 'Delivery'}
                                        </Label>
                                    </div>
                                    {deliveryMethod == 'delivery' && (
                                        <>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="mtn" id="mtn" />
                                                <Label htmlFor="mtn">MTN Mobile Payment</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="orange" id="orange" />
                                                <Label htmlFor="orange">
                                                    Orange Mobile Payment
                                                </Label>
                                            </div>
                                        </>
                                    )}
                                </RadioGroup>
                            </div>

                            {(paymentMethod === 'mtn' || paymentMethod === 'orange') && (
                                <Card className="bg-slate-100 border border-slate-300 dark:bg-gray-900 dark:border-gray-600">
                                    <CardContent className="space-y-2">
                                        <h6 className="pt-4 text-sm font-medium text-gray-700">
                                            Mobile Payment Details
                                        </h6>
                                        <div className="space-y-1">
                                            <Label htmlFor="mobilePaymentName">Name</Label>
                                            <Input
                                                id="mobilePaymentName"
                                                value={mobilePaymentName}
                                                onChange={(e) =>
                                                    setMobilePaymentName(e.target.value)
                                                }
                                                placeholder="Enter your name"
                                                className="bg-background"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="mobilePaymentPhone">Phone Number</Label>
                                            <div className="flex">
                                                <Input
                                                    id="mobilePaymentPhone"
                                                    type="tel"
                                                    value={mobilePaymentPhone}
                                                    onChange={(e) =>
                                                        setMobilePaymentPhone(e.target.value)
                                                    }
                                                    placeholder="Enter phone number"
                                                    className="rounded-r-none bg-background"
                                                />
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button
                                                            variant="outline"
                                                            className="rounded-l-none"
                                                        >
                                                            <ChevronDown className="h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <div className="space-y-1 px-2">
                                                            {userPhoneNumbers.map((number) => (
                                                                <DropdownMenuItem
                                                                    key={number.toString()}
                                                                    className={`cursor-pointer  ${
                                                                        mobilePaymentPhone == number
                                                                            ? 'bg-slate-200 dark:bg-slate-700'
                                                                            : ''
                                                                    }`}
                                                                    onClick={() =>
                                                                        setMobilePaymentPhone(
                                                                            number
                                                                        )
                                                                    }
                                                                >
                                                                    <span># {number}</span>
                                                                </DropdownMenuItem>
                                                            ))}
                                                        </div>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                            <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                                <CardHeader
                                    className="bg-blue-700 text-white cursor-pointer py-4"
                                    onClick={toggleTotal}
                                >
                                    <CardTitle className="flex justify-between items-center">
                                        <div>
                                            <span className="text-lg">Total Price</span>
                                        </div>
                                        <div className="flex items-center">
                                            <Badge variant={'secondary'} className="text-xl mr-2">
                                                ${totalPrice.toFixed(2)}
                                            </Badge>
                                            {expandTotal ? <ChevronUp /> : <ChevronDown />}
                                        </div>
                                    </CardTitle>
                                </CardHeader>
                                {expandTotal && (
                                    <CardContent className="pb-2">
                                        <div className="space-y-1 mt-2">
                                            <div className="flex justify-between">
                                                <span>Bottle Price</span>
                                                <span>{`$${bottle.price.toFixed(2)}`}</span>
                                            </div>
                                            {!!deliveryFee && (
                                                <div className="flex justify-between">
                                                    <span>Delivery Fee {deliveryAgent && '+ V.I.P'}</span>
                                                    <span>{`$${deliveryFee.toFixed(2)}`}</span>
                                                </div>
                                            )}
                                            {(paymentMethod === 'mtn' ||
                                                paymentMethod === 'orange') && (
                                                <div className="flex justify-between">
                                                    <span>Payment Fee:</span>
                                                    <span>$5.00</span>
                                                </div>
                                            )}
                                        </div>
                                    </CardContent>
                                )}
                            </Card>
                        </>
                    )}

                    <div className="flex justify-between">
                        {step === 2 && (
                            <Button type="button" onClick={handlePrevious} variant="outline">
                                <ChevronLeft className="mr-2 h-4 w-4" /> Previous
                            </Button>
                        )}
                        <Button type="submit" className={step === 1 ? 'w-full' : 'w-1/2'}>
                            {step === 1 ? 'Next' : 'Place Order'}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
