import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MapPin, Phone, DollarSign, Calendar, Clock, Package, X, CheckCircle, AlertCircle, Truck, ArrowUpDown } from 'lucide-react'

interface Order {
  id: string
  status: 'pending' | 'awaiting' | 'completed' | 'rejected' | 'on_return' | 'on_transit'
  bottle: {
    brand: string
    size: string
    type: string
  }
  customer: {
    name: string
    address: string
    phoneNumber: string
  }
  store: {
    name: string
    address: string
  }
  deliveryCost: number
  totalAmount: number
  paymentMethod: 'cash' | 'mtn' | 'orange'
  createdAt: string
  completedAt?: string
  rejectedAt?: string
  rejectionReason?: string
  expiresAt?: string
}

// Sample data for demonstration
const orders: Order[] = [
    {
        id: '001',
        status: 'pending',
        bottle: { brand: 'TotalEnergies', size: '13kg', type: 'Propane' },
        customer: {
            name: 'John Doe',
            address: '123 Main St, City',
            phoneNumber: '+1234567890',
        },
        store: {
            name: "Bob's Gas Store",
            address: '789 Store St, City',
        },
        deliveryCost: 5,
        totalAmount: 55,
        paymentMethod: 'cash',
        createdAt: '2023-05-20 10:30',
        expiresAt: new Date(Date.now() + 100 * 60 * 1000).toISOString(),
    },
    {
        id: '002',
        status: 'awaiting',
        bottle: { brand: 'Shell', size: '6kg', type: 'Butane' },
        customer: {
            name: 'Jane Smith',
            address: '456 Elm St, Town',
            phoneNumber: '+1987654321',
        },
        store: {
            name: 'Quick Gas',
            address: '321 Shop Ave, Town',
        },
        deliveryCost: 3,
        totalAmount: 30,
        paymentMethod: 'mtn',
        createdAt: '2023-05-20 09:15',
    },
    {
        id: '003',
        status: 'completed',
        bottle: { brand: 'BP', size: '20kg', type: 'Propane' },
        customer: {
            name: 'Alice Johnson',
            address: '789 Oak Rd, Village',
            phoneNumber: '+1122334455',
        },
        store: {
            name: 'Gas & More',
            address: '159 Market St, Village',
        },
        deliveryCost: 7,
        totalAmount: 70,
        paymentMethod: 'orange',
        createdAt: '2023-05-20 11:00',
        completedAt: '2023-05-20 13:30',
    },
    {
        id: '004',
        status: 'rejected',
        bottle: { brand: 'Exxon', size: '15kg', type: 'Propane' },
        customer: {
            name: 'Bob Wilson',
            address: '101 Pine St, Suburb',
            phoneNumber: '+1654321098',
        },
        store: {
            name: 'Fuel Express',
            address: '753 Fuel Ln, Suburb',
        },
        deliveryCost: 6,
        totalAmount: 60,
        paymentMethod: 'cash',
        createdAt: '2023-05-20 14:00',
        rejectedAt: '2023-05-20 14:15',
        rejectionReason: 'Customer not available',
    },
    {
        id: '004',
        status: 'on_return',
        bottle: { brand: 'Exxon', size: '15kg', type: 'Propane' },
        customer: {
            name: 'Bob Wilson',
            address: '101 Pine St, Suburb',
            phoneNumber: '+1654321098',
        },
        store: {
            name: 'Fuel Express',
            address: '753 Fuel Ln, Suburb',
        },
        deliveryCost: 6,
        totalAmount: 60,
        paymentMethod: 'cash',
        createdAt: '2023-05-20 14:00',
        rejectedAt: '2023-05-20 14:15',
        rejectionReason: 'Customer not available',
    },
    {
        id: '004',
        status: 'on_transit',
        bottle: { brand: 'Exxon', size: '15kg', type: 'Propane' },
        customer: {
            name: 'Bob Wilson',
            address: '101 Pine St, Suburb',
            phoneNumber: '+1654321098',
        },
        store: {
            name: 'Fuel Express',
            address: '753 Fuel Ln, Suburb',
        },
        deliveryCost: 6,
        totalAmount: 60,
        paymentMethod: 'cash',
        createdAt: '2023-05-20 14:00',
        rejectedAt: '2023-05-20 14:15',
        rejectionReason: 'Customer not available',
    },
    {
        id: '004',
        status: 'on_transit',
        bottle: { brand: 'Exxon', size: '15kg', type: 'Propane' },
        customer: {
            name: 'Bob Wilson',
            address: '101 Pine St, Suburb',
            phoneNumber: '+1654321098',
        },
        store: {
            name: 'Fuel Express',
            address: '753 Fuel Ln, Suburb',
        },
        deliveryCost: 6,
        totalAmount: 60,
        paymentMethod: 'cash',
        createdAt: '2023-05-20 14:00',
        rejectedAt: '2023-05-20 14:15',
        rejectionReason: 'Customer not available',
    },
];

export default function Dashboard() {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)
  const [currentOrders, setCurrentOrders] = useState(orders)

  const pendingOrders = currentOrders.filter((order) => order.status === 'pending')
  const orderCounts = {
    pending: currentOrders.filter((order) => order.status === 'pending').length,
    awaiting: currentOrders.filter((order) => order.status === 'awaiting').length,
    on_return: currentOrders.filter((order) => order.status === 'on_return').length,
    on_transit: currentOrders.filter((order) => order.status === 'on_transit').length,
  }
  const totalEarningsToday = currentOrders
    .filter((order) => order.status === 'completed')
    .reduce((total, order) => total + order.totalAmount, 0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentOrders(prevOrders =>
        prevOrders.map(order => {
          if (order.status === 'pending' && new Date(order.expiresAt) <= new Date()) {
            return { ...order, status: 'rejected', rejectionReason: 'Expired' }
          }
          return order
        })
      )
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const handleAcceptOrder = (orderId: string) => {
    setCurrentOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId ? { ...order, status: 'awaiting' } : order
      )
    )
    setIsDetailsOpen(false)
  }

  const handleRejectOrder = (orderId: string) => {
    setCurrentOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId ? { ...order, status: 'rejected', rejectionReason: 'Agent rejected' } : order
      )
    )
    setIsDetailsOpen(false)
  }

  const renderOrderCard = (order: Order) => {
    const expirationTime = new Date(order.expiresAt).getTime()
    const now = new Date().getTime()
    const timeLeft = Math.max(0, Math.floor((expirationTime - now) / 1000))
    const minutes = Math.floor(timeLeft / 60)
    const seconds = timeLeft % 60

    return (
      <Card key={order.id} className="mb-4">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Order #{order.id}</CardTitle>
          <Badge variant={order.status === 'pending' ? 'secondary' : 'default'}>
            {order.status === 'pending' ? (
              <Clock className="mr-1 h-3 w-3" />
            ) : (
              <Truck className="mr-1 h-3 w-3" />
            )}
            Pending
          </Badge>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2">
            <div>
              <span className="font-bold">
                {order.bottle.brand} - {order.bottle.size}
              </span>{' '}
              {order.bottle.type}
            </div>
            <div className="flex items-center">
              <MapPin className="mr-2 h-4 w-4 text-muted-foreground" />
              {order.customer.address}
            </div>
            <div className="flex items-center">
              <DollarSign className="mr-2 h-4 w-4 text-muted-foreground" />
              Total: ${order.totalAmount.toFixed(2)}
            </div>
            <div className="flex items-center text-orange-500">
              <Clock className="mr-2 h-4 w-4" />
              Time left: {minutes}:{seconds.toString().padStart(2, '0')}
            </div>
            <Button
              variant="outline"
              onClick={() => {
                setSelectedOrder(order)
                setIsDetailsOpen(true)
              }}
            >
              View Details
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="container mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{orderCounts.pending}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Awaiting Pickup</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{orderCounts.awaiting}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On Transit</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{orderCounts.on_transit}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">To Be Return</CardTitle>
            <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{orderCounts.on_return}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pending Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[400px] pr-4">
            {pendingOrders.length > 0 ? (
              pendingOrders.map(renderOrderCard)
            ) : (
              <p className="text-center text-muted-foreground">
                No pending orders for today.
              </p>
            )}
          </ScrollArea>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Today's Earnings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">${totalEarningsToday.toFixed(2)}</div>
          <p className="text-sm text-muted-foreground">Total from completed deliveries</p>
        </CardContent>
      </Card>

      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Order Details</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="grid gap-4">
              <div>
                <h3 className="font-bold">Order Status</h3>
                <Badge
                  variant={
                    selectedOrder.status === 'completed'
                      ? 'default'
                      : 'secondary'
                  }
                >
                  {selectedOrder.status === 'completed' ? (
                    <CheckCircle className="mr-1 h-3 w-3" />
                  ) : (
                    <Clock className="mr-1 h-3 w-3" />
                  )}
                  {selectedOrder.status.charAt(0).toUpperCase() +
                    selectedOrder.status.slice(1)}
                </Badge>
              </div>
              <div>
                <h3 className="font-bold">Bottle</h3>
                <p>
                  {selectedOrder.bottle.brand} - {selectedOrder.bottle.size}{' '}
                  {selectedOrder.bottle.type}
                </p>
              </div>
              <div>
                <h3 className="font-bold">Customer</h3>
                <p>{selectedOrder.customer.name}</p>
                <p className="flex items-center">
                  <MapPin className="mr-2 h-4 w-4" />
                  {selectedOrder.customer.address}
                </p>
                <p className="flex items-center">
                  <Phone className="mr-2 h-4 w-4" />
                  {selectedOrder.customer.phoneNumber}
                </p>
              </div>
              <div>
                <h3 className="font-bold">Store</h3>
                <p>{selectedOrder.store.name}</p>
                <p className="flex items-center">
                  <MapPin className="mr-2 h-4 w-4" />
                  {selectedOrder.store.address}
                </p>
              </div>
              <div>
                <h3 className="font-bold">Payment</h3>
                <p>Delivery Cost: ${selectedOrder.deliveryCost.toFixed(2)}</p>
                <p>Total Amount: ${selectedOrder.totalAmount.toFixed(2)}</p>
                <p>Payment Method: {selectedOrder.paymentMethod.toUpperCase()}</p>
              </div>
              <div>
                <h3 className="font-bold">Timestamps</h3>
                <p className="flex items-center">
                  <Clock className="mr-2 h-4 w-4" />
                  Created: {selectedOrder.createdAt}
                </p>
                {selectedOrder.status === 'completed' &&
                  selectedOrder.completedAt && (
                    <p className="flex items-center">
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Completed: {selectedOrder.completedAt}
                    </p>
                  )}
                {selectedOrder.status === 'rejected' &&
                  selectedOrder.rejectedAt && (
                    <>
                      <p className="flex items-center">
                        <X className="mr-2 h-4 w-4" />
                        Rejected: {selectedOrder.rejectedAt}
                      </p>
                      <p className="flex items-center">
                        <AlertCircle className="mr-2 h-4 w-4" />
                        Reason: {selectedOrder.rejectionReason}
                      </p>
                    </>
                  )}
              </div>
            </div>
          )}
          <DialogFooter>
            {selectedOrder && selectedOrder.status === 'pending' && (
              <>
                <Button onClick={() => handleRejectOrder(selectedOrder.id)} variant="destructive">
                  Reject Order
                </Button>
                <Button onClick={() => handleAcceptOrder(selectedOrder.id)} size={'customSize_Accept'} >
                  Accept Order
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
