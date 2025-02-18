import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MapPin, Phone, DollarSign, Calendar, Clock, Package, X, CheckCircle, AlertCircle } from 'lucide-react'

interface Order {
  id: string
  status: 'completed' | 'rejected'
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
}

const orders: Order[] = [
  {
    id: '001',
    status: 'completed',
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
    completedAt: '2023-05-20 14:45',
  },
  {
    id: '002',
    status: 'rejected',
    bottle: { brand: 'Shell', size: '6kg', type: 'Butane' },
    customer: {
      name: 'Jane Smith',
      address: '456 Elm St, Town',
      phoneNumber: '+1987654321',
    },
    store: {
      name: "Quick Gas",
      address: '321 Shop Ave, Town',
    },
    deliveryCost: 3,
    totalAmount: 30,
    paymentMethod: 'mtn',
    createdAt: '2023-05-21 09:15',
    rejectedAt: '2023-05-21 09:30',
    rejectionReason: 'Customer cancelled the order',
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
      name: "Gas & More",
      address: '159 Market St, Village',
    },
    deliveryCost: 7,
    totalAmount: 70,
    paymentMethod: 'orange',
    createdAt: '2023-05-22 11:00',
    completedAt: '2023-05-22 13:30',
  },
]

export default function HistoryPage() {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)

  const renderOrderCard = (order: Order) => (
    <Card key={order.id} className="mb-4">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Order #{order.id}</CardTitle>
        <Badge variant={order.status === 'completed' ? 'default' : 'destructive'}>
          {order.status === 'completed' ? <CheckCircle className="mr-1 h-3 w-3" /> : <X className="mr-1 h-3 w-3" />}
          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="grid gap-2">
          <div>
            <span className="font-bold">{order.bottle.brand} - {order.bottle.size}</span> {order.bottle.type}
          </div>
          <div className="flex items-center">
            <MapPin className="mr-2 h-4 w-4 text-muted-foreground" />
            {order.customer.address}
          </div>
          <div className="flex items-center">
            <DollarSign className="mr-2 h-4 w-4 text-muted-foreground" />
            Total: ${order.totalAmount.toFixed(2)}
          </div>
          <div className="flex items-center">
            <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
            {order.status === 'completed' ? 'Completed' : 'Rejected'} on: {order.completedAt || order.rejectedAt}
          </div>
          <Button variant="outline" onClick={() => {
            setSelectedOrder(order)
            setIsDetailsOpen(true)
          }}>
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="container mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-bold">Order History</h1>
      
      <div className="text-lg font-semibold mb-2">
        Total Orders: {orders.length}
      </div>
      <ScrollArea className="h-[calc(100vh-150px)]">
        {orders.map(renderOrderCard)}
      </ScrollArea>

      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Order Details</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="grid gap-4">
              <div>
                <h3 className="font-bold">Order Status</h3>
                <Badge variant={selectedOrder.status === 'completed' ? 'default' : 'destructive'}>
                  {selectedOrder.status === 'completed' ? <CheckCircle className="mr-1 h-3 w-3" /> : <X className="mr-1 h-3 w-3" />}
                  {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
                </Badge>
              </div>
              <div>
                <h3 className="font-bold">Bottle</h3>
                <p>{selectedOrder.bottle.brand} - {selectedOrder.bottle.size} {selectedOrder.bottle.type}</p>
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
                {selectedOrder.status === 'completed' && (
                  <p className="flex items-center">
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Completed: {selectedOrder.completedAt}
                  </p>
                )}
                {selectedOrder.status === 'rejected' && (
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
        </DialogContent>
      </Dialog>
    </div>
  )
}