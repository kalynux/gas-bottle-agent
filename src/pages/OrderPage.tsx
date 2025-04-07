import React, { useState } from 'react'
import { useSwipeable } from 'react-swipeable'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Phone, MapPin, DollarSign, Calendar, Clock } from 'lucide-react'

interface Order {
  id: string
  status: 'pending' | 'awaiting' | 'in_transit' | 'on_return' | 'completed'
  bottle: {
    brand: string
    size: string
    type: string
  }
  customer: {
    name: string
    address: string
    addressDescription: string
    phoneNumbers: string[]
  }
  store: {
    name: string
    address: string
    openingTime: string
    closingTime: string
    ownerPhoneNumbers: string[]
  }
  deliveryCost: number
  totalAmount: number
  paymentMethod: 'cash' | 'mtn' | 'orange'
  createdAt: string
  deliveryDeadline: string
}

const orders: Order[] = [
  {
    id: '001',
    status: 'pending',
    bottle: { brand: 'TotalEnergies', size: '13kg', type: 'Propane' },
    customer: {
      name: 'John Doe',
      address: '123 Main St, City',
      addressDescription: 'Blue house with white fence',
      phoneNumbers: ['123-456-7890', '098-765-4321'],
    },
    store: {
      name: "Bob's Gas Store",
      address: '789 Store St, City',
      openingTime: '08:00',
      closingTime: '18:00',
      ownerPhoneNumbers: ['111-222-3333', '444-555-6666'],
    },
    deliveryCost: 5,
    totalAmount: 55,
    paymentMethod: 'cash',
    createdAt: '2023-05-20',
    deliveryDeadline: '2023-05-22',
  },
  {
    id: '002',
    status: 'completed',
    bottle: { brand: 'Shell', size: '6kg', type: 'Butane' },
    customer: {
      name: 'Jane Smith',
      address: '456 Maple Ave, City',
      addressDescription: 'Green apartment on the third floor',
      phoneNumbers: ['234-567-8901'],
    },
    store: {
      name: "City Gas Depot",
      address: '123 Depot Rd, City',
      openingTime: '07:00',
      closingTime: '19:00',
      ownerPhoneNumbers: ['555-666-7777'],
    },
    deliveryCost: 10,
    totalAmount: 45,
    paymentMethod: 'orange',
    createdAt: '2023-05-21',
    deliveryDeadline: '2023-05-23',
  },
  {
    id: '003',
    status: 'in_transit',
    bottle: { brand: 'BP', size: '20kg', type: 'Propane' },
    customer: {
      name: 'Michael Lee',
      address: '789 Oak St, City',
      addressDescription: 'Red brick house',
      phoneNumbers: ['345-678-9012'],
    },
    store: {
      name: "Gas & More",
      address: '321 Gas St, City',
      openingTime: '06:00',
      closingTime: '20:00',
      ownerPhoneNumbers: ['555-444-3333'],
    },
    deliveryCost: 7,
    totalAmount: 70,
    paymentMethod: 'mtn',
    createdAt: '2023-05-22',
    deliveryDeadline: '2023-05-24',
  },
  {
    id: '004',
    status: 'pending',
    bottle: { brand: 'Repsol', size: '25kg', type: 'Propane' },
    customer: {
      name: 'Emily White',
      address: '951 Pine Dr, City',
      addressDescription: 'House with a red door',
      phoneNumbers: ['456-789-0123'],
    },
    store: {
      name: "The Gas Guys",
      address: '258 Main St, City',
      openingTime: '08:30',
      closingTime: '17:30',
      ownerPhoneNumbers: ['333-222-1111'],
    },
    deliveryCost: 5,
    totalAmount: 85,
    paymentMethod: 'cash',
    createdAt: '2023-05-23',
    deliveryDeadline: '2023-05-25',
  },
  {
    id: '005',
    status: 'awaiting',
    bottle: { brand: 'Chevron', size: '18kg', type: 'Butane' },
    customer: {
      name: 'Sophia Brown',
      address: '147 Birch St, City',
      addressDescription: 'Two-story house with a garden',
      phoneNumbers: ['567-890-1234'],
    },
    store: {
      name: "Fast Gas Service",
      address: '369 Gas St, City',
      openingTime: '09:00',
      closingTime: '18:00',
      ownerPhoneNumbers: ['888-777-6666'],
    },
    deliveryCost: 8,
    totalAmount: 60,
    paymentMethod: 'orange',
    createdAt: '2023-05-24',
    deliveryDeadline: '2023-05-26',
  },
  {
    id: '006',
    status: 'in_transit',
    bottle: { brand: 'Linde', size: '11kg', type: 'Propane' },
    customer: {
      name: 'Daniel Harris',
      address: '159 Cedar Pl, City',
      addressDescription: 'Corner house next to the park',
      phoneNumbers: ['678-901-2345'],
    },
    store: {
      name: "Jerry's Gas Shop",
      address: '741 West St, City',
      openingTime: '07:00',
      closingTime: '22:00',
      ownerPhoneNumbers: ['444-333-2222'],
    },
    deliveryCost: 6,
    totalAmount: 40,
    paymentMethod: 'cash',
    createdAt: '2023-05-25',
    deliveryDeadline: '2023-05-27',
  },
  {
    id: '007',
    status: 'completed',
    bottle: { brand: 'Air Liquide', size: '30kg', type: 'Propane' },
    customer: {
      name: 'Olivia Green',
      address: '852 Spruce Ave, City',
      addressDescription: 'Large house on the hill',
      phoneNumbers: ['789-012-3456'],
    },
    store: {
      name: "Home Gas Supply",
      address: '159 Supply Rd, City',
      openingTime: '09:00',
      closingTime: '19:00',
      ownerPhoneNumbers: ['555-333-1111'],
    },
    deliveryCost: 9,
    totalAmount: 95,
    paymentMethod: 'orange',
    createdAt: '2023-05-26',
    deliveryDeadline: '2023-05-28',
  },
  {
    id: '008',
    status: 'pending',
    bottle: { brand: 'Airgas', size: '7kg', type: 'Butane' },
    customer: {
      name: 'David Smith',
      address: '753 Elm St, City',
      addressDescription: 'House with garage',
      phoneNumbers: ['890-123-4567'],
    },
    store: {
      name: "Local Gas Depot",
      address: '456 Depot Dr, City',
      openingTime: '08:00',
      closingTime: '18:00',
      ownerPhoneNumbers: ['321-654-9870'],
    },
    deliveryCost: 5,
    totalAmount: 30,
    paymentMethod: 'cash',
    createdAt: '2023-05-27',
    deliveryDeadline: '2023-05-29',
  },
  {
    id: '009',
    status: 'awaiting',
    bottle: { brand: 'Ferrel Gas', size: '15kg', type: 'Propane' },
    customer: {
      name: 'Sophia Adams',
      address: '654 Oak St, City',
      addressDescription: 'House with yellow shutters',
      phoneNumbers: ['234-321-4567'],
    },
    store: {
      name: "Discount Gas Co.",
      address: '321 Discount Rd, City',
      openingTime: '06:30',
      closingTime: '19:30',
      ownerPhoneNumbers: ['212-333-7777'],
    },
    deliveryCost: 4,
    totalAmount: 55,
    paymentMethod: 'mtn',
    createdAt: '2023-05-28',
    deliveryDeadline: '2023-05-30',
  },
  {
    id: '010',
    status: 'in_transit',
    bottle: { brand: 'TotalEnergies', size: '20kg', type: 'Propane' },
    customer: {
      name: 'James Smith',
      address: '123 Birch St, City',
      addressDescription: 'Near the school',
      phoneNumbers: ['567-123-4567'],
    },
    store: {
      name: "Quick Gas Stop",
      address: '456 Quick St, City',
      openingTime: '08:00',
      closingTime: '20:00',
      ownerPhoneNumbers: ['999-888-7777'],
    },
    deliveryCost: 8,
    totalAmount: 75,
    paymentMethod: 'cash',
    createdAt: '2023-05-29',
    deliveryDeadline: '2023-05-31',
  }
];

export default function OrderPage() {
  const [activeTab, setActiveTab] = useState<Order['status']>('pending')
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [isCustomerDialogOpen, setIsCustomerDialogOpen] = useState(false)
  const [isStoreDialogOpen, setIsStoreDialogOpen] = useState(false)

  const handlers = useSwipeable({
    onSwipedLeft: () => {
      const tabs: Order['status'][] = ['pending', 'awaiting', 'in_transit', 'on_return', 'completed']
      const currentIndex = tabs.indexOf(activeTab)
      if (currentIndex < tabs.length - 1) {
        setActiveTab(tabs[currentIndex + 1])
      }
    },
    onSwipedRight: () => {
      const tabs: Order['status'][] = ['pending', 'awaiting', 'in_transit', 'on_return', 'completed']
      const currentIndex = tabs.indexOf(activeTab)
      if (currentIndex > 0) {
        setActiveTab(tabs[currentIndex - 1])
      }
    },
    // preventDefaultTouchmoveEvent: true,
    trackMouse: true
  })

  const filteredOrders = orders.filter(order => order.status === activeTab)

  const tabVariants = {
    enter: (direction: number) => {
      return {
        x: direction > 0 ? 1000 : -1000,
        opacity: 0
      }
    },
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => {
      return {
        zIndex: 0,
        x: direction < 0 ? 1000 : -1000,
        opacity: 0
      }
    }
  }

  const renderOrderCard = (order: Order) => (
    <Card key={order.id} className={`mb-4 border-l-4 border-l-${getStatusColor(order.status)}`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Order #{order.id}</CardTitle>
        <Badge variant={getStatusVariant(order.status)}> {order.status} </Badge>
      </CardHeader>
      <CardContent>
        <div className="grid gap-2">
          <div>
            <span className="font-bold">{order.bottle.brand} - {order.bottle.size}</span> {order.bottle.type}
          </div>
           <div className='grid grid-column flex justify-start'>
              <span>
                <Button
                  variant="link"
                  className={`p-0 h-auto ${activeTab === 'in_transit' ? 'font-bold' : ''}`}
                  onClick={() => {
                    setSelectedOrder(order)
                    setIsCustomerDialogOpen(true)
                  }}
                >
                  <MapPin className="mr-2 h-3 w-4" />
                  {order.customer.address}
                  <Badge variant={'orderCardStyle'} >Client</Badge>
                </Button>
              </span>
             <span className='h-1'>
             </span>

            <span>
              <Button
                variant="link"
                className={`p-0 h-auto ${(activeTab === 'awaiting' || activeTab === 'on_return') ? 'font-bold' : ''}`}
                onClick={() => {
                  setSelectedOrder(order)
                  setIsStoreDialogOpen(true)
                }}
               >
                <MapPin className="mr-2 h-4 w-4" />
                {order.store.address}
                <Badge variant={'orderCardStyle'} >Store </Badge>
              </Button>

            </span>
           </div>
          <div className="flex justify-between">
            <span>Delivery Cost:</span>
            <span>${order.deliveryCost.toFixed(2)}</span>
          </div>
          {order.paymentMethod === 'cash' && (
            <div className="flex justify-between">
              <span>Total Amount (Cash):</span>
              <span>${order.totalAmount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between">
            {/* <span>Created:</span> */}
            <span>
              {order.createdAt}
            </span>
            <span>
              {order.deliveryDeadline}
            </span>
          </div>
          {/* <div className="flex justify-between">
            {/* <span>Deadline:</span> */}
            {/* <span>{order.deliveryDeadline}</span> */}
          {/*</div> */}
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="container mx-auto p-4 space-y-6" {...handlers}>
      <h1 className="text-2xl font-bold">Orders</h1>

      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as Order['status'])} className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="pending">
            {activeTab === "pending"
              ? <>Pending</>
              : <i className="fa fa-clock-o"></i>}
            ({orders.filter(o => o.status === 'pending').length})</TabsTrigger>
          <TabsTrigger value="awaiting">
            {activeTab === 'awaiting'
              ? <>Awaiting</>
              : <i className="fa fa-spinner" aria-hidden="true"></i>}
            ({orders.filter(o => o.status === 'awaiting').length})</TabsTrigger>
          <TabsTrigger value="in_transit">
            {activeTab === 'in_transit'
              ? <>In_Transit</>
              : <i className="fa fa-truck" aria-hidden="true"></i>}
            ({orders.filter(o => o.status === 'in_transit').length})</TabsTrigger>
          <TabsTrigger value="on_return">
            {activeTab === 'on_return'
              ? <>On Return</>
              : <i className="fa fa-reply" aria-hidden="true"></i>}
            ({orders.filter(o => o.status === 'on_return').length})</TabsTrigger>
          <TabsTrigger value="completed">
            {activeTab === 'completed'
              ? <>Completed</>
              : <i className="fa fa-check-square-o" aria-hidden="true"></i>}
            ({orders.filter(o => o.status === 'completed').length})</TabsTrigger>
        </TabsList>
        <AnimatePresence initial={false} custom={activeTab}>
          <motion.div
            key={activeTab}
            custom={activeTab}
            variants={tabVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
          >
            <TabsContent value={activeTab} className="mt-4">
              <ScrollArea className="h-[calc(100vh-200px)]">
                {filteredOrders.map(renderOrderCard)}
              </ScrollArea>
            </TabsContent>
          </motion.div>
        </AnimatePresence>
      </Tabs>

      <Dialog open={isCustomerDialogOpen} onOpenChange={setIsCustomerDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Customer Details</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="grid gap-4">
              <div>
                <h3 className="font-bold">Name</h3>
                <p>{selectedOrder.customer.name}</p>
              </div>
              <div>
                <h3 className="font-bold">Address</h3>
                <p>{selectedOrder.customer.address}</p>
                <p className="text-sm text-muted-foreground">{selectedOrder.customer.addressDescription}</p>
              </div>
              <div>
                <h3 className="font-bold">Phone Numbers</h3>
                {selectedOrder.customer.phoneNumbers.map((number, index) => (
                  <Button key={index} variant="outline" className="mr-2 mb-2" onClick={() => window.open(`tel:${number}`)}>
                    <Phone className="mr-2 h-4 w-4" />
                    {number}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={isStoreDialogOpen} onOpenChange={setIsStoreDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Store Details</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="grid gap-4">
              <div>
                <h3 className="font-bold">Name</h3>
                <p>{selectedOrder.store.name}</p>
              </div>
              <div>
                <h3 className="font-bold">Address</h3>
                <p>{selectedOrder.store.address}</p>
              </div>
              <div>
                <h3 className="font-bold">Opening Hours</h3>
                <p>
                  <Clock className="inline mr-2 h-4 w-4" />
                  {selectedOrder.store.openingTime} - {selectedOrder.store.closingTime}
                </p>
              </div>
              <div>
                <h3 className="font-bold">Owner Phone Numbers</h3>
                {selectedOrder.store.ownerPhoneNumbers.map((number, index) => (
                  <Button key={index} variant="outline" className="mr-2 mb-2" onClick={() => window.open(`tel:${number}`)}>
                    <Phone className="mr-2 h-4 w-4" />
                    {number}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

function getStatusColor(status: Order['status']): string {
  switch (status) {
    case 'pending': return 'yellow-500'
    case 'awaiting': return 'blue-500'
    case 'in_transit': return 'green-500'
    case 'on_return': return 'purple-500'
    case 'completed': return 'gray-500'
  }
}

function getStatusVariant(status: Order['status']): "default" | "secondary" | "destructive" | "outline" {
  switch (status) {
    case 'pending': return 'secondary'
    case 'awaiting': return 'default'
    case 'in_transit': return 'default'
    case 'on_return': return 'outline'
    case 'completed': return 'default'
  }
}