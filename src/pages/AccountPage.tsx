import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/hooks/use-toast"
import { AlertCircle, DollarSign, User, Phone, Lock, Edit2, Plus, X } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"

interface DeliveryPerson {
  id: string
  name: string
  nickname: string
  email: string | null
  phoneNumbers: { number: string; isPrimary: boolean }[]
  totalEarned: number
  premiumFee: number
  withdrawalPhoneNumber: string
}

export default function AccountPage() {
  const { toast } = useToast()
  const [deliveryPerson, setDeliveryPerson] = useState<DeliveryPerson>({
    id: '1',
    name: 'John Doe',
    nickname: 'Speedy John',
    email: 'john.doe@example.com',
    phoneNumbers: [
      { number: '+1234567890', isPrimary: true },
      { number: '+1987654321', isPrimary: false },
    ],
    totalEarned: 1500.00,
    premiumFee: 15,
    withdrawalPhoneNumber: '+1234567890',
  })
  const [isEditingPremiumFee, setIsEditingPremiumFee] = useState(false)
  const [isEditingNickname, setIsEditingNickname] = useState(false)
  const [isChangingSecurityCode, setIsChangingSecurityCode] = useState(false)
  const [oldSecurityCode, setOldSecurityCode] = useState('')
  const [newSecurityCode, setNewSecurityCode] = useState('')
  const [isConfirmingWithdrawal, setIsConfirmingWithdrawal] = useState(false)
  const [isAddingPhoneNumber, setIsAddingPhoneNumber] = useState(false)
  const [newPhoneNumber, setNewPhoneNumber] = useState('')
  const [isEditingName, setIsEditingName] = useState(false)
  const [isEditingEmail, setIsEditingEmail] = useState(false)

  const handlePremiumFeeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFee = parseFloat(e.target.value)
    if (!isNaN(newFee) && newFee >= 0) {
      setDeliveryPerson(prev => ({ ...prev, premiumFee: newFee }))
    }
  }

  const togglePremiumFeeEdit = () => {
    setIsEditingPremiumFee(!isEditingPremiumFee)
    if (isEditingPremiumFee) {
      toast({
        title: "Premium fee updated",
        description: `Your premium delivery fee has been set to $${deliveryPerson.premiumFee.toFixed(2)}.`,
      })
    }
  }

  const handleNicknameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDeliveryPerson(prev => ({ ...prev, nickname: e.target.value }))
  }

  const toggleNicknameEdit = () => {
    setIsEditingNickname(!isEditingNickname)
    if (isEditingNickname) {
      toast({
        title: "Nickname updated",
        description: `Your delivery nickname has been set to "${deliveryPerson.nickname}".`,
      })
    }
  }

  const handleSecurityCodeChange = () => {
    // Here you would typically send a request to your backend to verify the old code and set the new one
    toast({
      title: "Security code updated",
      description: "Your security code has been successfully changed.",
    })
    setIsChangingSecurityCode(false)
    setOldSecurityCode('')
    setNewSecurityCode('')
  }

  const handleWithdrawalRequest = () => {
    const withdrawalAmount = Math.floor(deliveryPerson.totalEarned / 100) * 100
    if (withdrawalAmount < 100) {
      toast({
        title: "Insufficient funds",
        description: "You need at least $100 to make a withdrawal.",
        variant: "destructive",
      })
      return
    }
    setIsConfirmingWithdrawal(true)
  }

  const confirmWithdrawal = () => {
    const withdrawalAmount = Math.floor(deliveryPerson.totalEarned / 100) * 100
    const fee = withdrawalAmount * 0.02
    const netAmount = withdrawalAmount - fee

    // Here you would typically send a request to your backend
    toast({
      title: "Withdrawal processed",
      description: `$${netAmount.toFixed(2)} has been sent to ${deliveryPerson.withdrawalPhoneNumber}. A fee of $${fee.toFixed(2)} was applied.`,
    })
    setDeliveryPerson(prev => ({ ...prev, totalEarned: prev.totalEarned - withdrawalAmount }))
    setIsConfirmingWithdrawal(false)
  }

  const handleAddPhoneNumber = () => {
    if (newPhoneNumber) {
      setDeliveryPerson(prev => ({
        ...prev,
        phoneNumbers: [...prev.phoneNumbers, { number: newPhoneNumber, isPrimary: false }]
      }))
      setNewPhoneNumber('')
      setIsAddingPhoneNumber(false)
      toast({
        title: "Phone number added",
        description: `New phone number ${newPhoneNumber} has been added to your account.`,
      })
    }
  }

  const handleRemovePhoneNumber = (numberToRemove: string) => {
    setDeliveryPerson(prev => ({
      ...prev,
      phoneNumbers: prev.phoneNumbers.filter(phone => phone.number !== numberToRemove)
    }))
    toast({
      title: "Phone number removed",
      description: `Phone number ${numberToRemove} has been removed from your account.`,
    })
  }

  const handleSetPrimaryPhoneNumber = (numberToSetPrimary: string) => {
    setDeliveryPerson(prev => ({
      ...prev,
      phoneNumbers: prev.phoneNumbers.map(phone => ({
        ...phone,
        isPrimary: phone.number === numberToSetPrimary
      }))
    }))
    toast({
      title: "Primary phone number updated",
      description: `${numberToSetPrimary} is now your primary phone number.`,
    })
  }

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDeliveryPerson(prev => ({ ...prev, name: e.target.value }))
  }

  const toggleNameEdit = () => {
    setIsEditingName(!isEditingName)
    if (isEditingName) {
      toast({
        title: "Name updated",
        description: `Your name has been updated to "${deliveryPerson.name}".`,
      })
    }
  }

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDeliveryPerson(prev => ({ ...prev, email: e.target.value }))
  }

  const toggleEmailEdit = () => {
    setIsEditingEmail(!isEditingEmail)
    if (isEditingEmail) {
      toast({
        title: "Email updated",
        description: `Your email has been updated to "${deliveryPerson.email}".`,
      })
    }
  }

  return (
    <div className="container mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-bold">Account</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Earnings Overview</CardTitle>
          <CardDescription>Your current earnings and withdrawal options</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-lg font-medium">Total Earned:</span>
            <span className="text-2xl font-bold text-green-600">${deliveryPerson.totalEarned.toFixed(2)}</span>
          </div>
          <Separator />
          <div className="space-y-2">
            <Button onClick={handleWithdrawalRequest} className="w-full">
              <DollarSign className="mr-2 h-4 w-4" />
              Request Withdrawal
            </Button>
            <p className="text-sm text-muted-foreground">
              Minimum withdrawal: $100. Withdrawals are rounded down to the nearest $100.
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Phone className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">Withdrawal phone number: {deliveryPerson.withdrawalPhoneNumber}</span>
          </div>
          <p className="text-sm text-muted-foreground">
            To change your withdrawal phone number, please contact support.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>Your account details and delivery fees</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <div className="flex items-center space-x-2">
                {isEditingName ? (
                  <Input
                    id="name"
                    value={deliveryPerson.name}
                    onChange={handleNameChange}
                  />
                ) : (
                  <Input id="name" value={deliveryPerson.name} readOnly />
                )}
                <Button size="sm" variant="outline" onClick={toggleNameEdit}>
                  <Edit2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div>
              <Label htmlFor="nickname">Delivery Nickname</Label>
              <div className="flex items-center space-x-2">
                {isEditingNickname ? (
                  <Input
                    id="nickname"
                    value={deliveryPerson.nickname}
                    onChange={handleNicknameChange}
                  />
                ) : (
                  <Input id="nickname" value={deliveryPerson.nickname} readOnly />
                )}
                <Button size="sm" variant="outline" onClick={toggleNicknameEdit}>
                  <Edit2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div>
              <Label htmlFor="email">Email (Optional)</Label>
              <div className="flex items-center space-x-2">
                {isEditingEmail ? (
                  <Input
                    id="email"
                    value={deliveryPerson.email || ''}
                    onChange={handleEmailChange}
                    placeholder="Enter email"
                  />
                ) : (
                  <Input id="email" value={deliveryPerson.email || ''} placeholder="Not provided" readOnly />
                )}
                <Button size="sm" variant="outline" onClick={toggleEmailEdit}>
                  <Edit2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Phone Numbers</Label>
            {deliveryPerson.phoneNumbers.map((phone, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Input value={phone.number} readOnly />
                {phone.isPrimary ? (
                  <Badge variant="secondary">Primary</Badge>
                ) : (
                  <Button size="sm" variant="outline" onClick={() => handleSetPrimaryPhoneNumber(phone.number)}>
                    Set Primary
                  </Button>
                )}
                {!phone.isPrimary && (
                  <Button size="sm" variant="outline" onClick={() => handleRemovePhoneNumber(phone.number)}>
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
            {isAddingPhoneNumber ? (
              <div className="flex items-center space-x-2">
                <Input
                  value={newPhoneNumber}
                  onChange={(e) => setNewPhoneNumber(e.target.value)}
                  placeholder="Enter new phone number"
                />
                <Button size="sm" onClick={handleAddPhoneNumber}>Add</Button>
                <Button size="sm" variant="outline" onClick={() => setIsAddingPhoneNumber(false)}>Cancel</Button>
              </div>
            ) : (
              <Button onClick={() => setIsAddingPhoneNumber(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add Phone Number
              </Button>
            )}
          </div>
          <Separator />
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <Label htmlFor="simpleFee">Simple Delivery Fee</Label>
              <span className="text-lg font-medium">$10.00</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <AlertCircle className="h-4 w-4" />
              <span>Set by default, not editable</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <Label htmlFor="premiumFee">Premium/VIP Delivery Fee</Label>
              {isEditingPremiumFee ? (
                <Input
                  id="premiumFee"
                  type="number"
                  value={deliveryPerson.premiumFee}
                  onChange={handlePremiumFeeChange}
                  className="w-24"
                />
              ) : (
                <span className="text-lg font-medium">${deliveryPerson.premiumFee.toFixed(2)}</span>
              )}
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="premium-fee-edit"
                checked={isEditingPremiumFee}
                onCheckedChange={togglePremiumFeeEdit}
              />
              <Label htmlFor="premium-fee-edit">Edit Premium Fee</Label>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button variant="outline" className="w-full" onClick={() => setIsChangingSecurityCode(true)}>
            <Lock className="mr-2 h-4 w-4" />
            Change Security Code
          </Button>
        </CardFooter>
      </Card>

      <Dialog open={isChangingSecurityCode} onOpenChange={setIsChangingSecurityCode}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Change Security Code</DialogTitle>
            <DialogDescription>
              Enter your old security code and a new one to update your account.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="old-code" className="text-right">
                Old Code
              </Label>
              <Input
                id="old-code"
                type="password"
                value={oldSecurityCode}
                onChange={(e) => setOldSecurityCode(e.target.value)}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="new-code" className="text-right">
                New Code
              </Label>
              <Input
                id="new-code"
                type="password"
                value={newSecurityCode}
                onChange={(e) => setNewSecurityCode(e.target.value)}
                className="col-span-3"
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" onClick={handleSecurityCodeChange}>Confirm Change</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isConfirmingWithdrawal} onOpenChange={setIsConfirmingWithdrawal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Withdrawal</DialogTitle>
            <DialogDescription>
              Please review the withdrawal details below.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p>Withdrawal Amount: ${Math.floor(deliveryPerson.totalEarned / 100) * 100}</p>
            <p>Fee (2%): ${(Math.floor(deliveryPerson.totalEarned / 100) * 2).toFixed(2)}</p>
            <p className="font-bold">
              Net Amount: ${(Math.floor(deliveryPerson.totalEarned / 100) * 98).toFixed(2)}
            </p>
            <p className="mt-2">
              The funds will be sent to: {deliveryPerson.withdrawalPhoneNumber}
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsConfirmingWithdrawal(false)}>Cancel</Button>
            <Button onClick={confirmWithdrawal}>Confirm Withdrawal</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}