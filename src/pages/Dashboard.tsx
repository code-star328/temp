
import { useState } from "react";
import { Search, Package, Users, ShoppingCart, Filter, Grid3X3, List } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Mock data - replace with your Shopify API data
const mockProducts = [
  {
    id: "1",
    title: "Sipsta Smart Water Bottle",
    handle: "sipsta-smart-bottle",
    tags: ["smart", "hydration", "tech"],
    price: "$99.99",
    inventory: 50,
    status: "active",
    image: "/lovable-uploads/c74c00c7-f260-47ff-8401-c9930b09eaf9.png"
  },
  {
    id: "2",
    title: "Sipsta Pro Bottle",
    handle: "sipsta-pro-bottle",
    tags: ["pro", "hydration", "premium"],
    price: "$149.99",
    inventory: 25,
    status: "active",
    image: "/lovable-uploads/af344524-a475-4bbf-977c-6c7b57ef74d1.png"
  }
];

const mockOrders = [
  {
    id: "#1001",
    customer: "John Doe",
    email: "john@example.com",
    total: "$99.99",
    status: "fulfilled",
    date: "2024-01-15"
  },
  {
    id: "#1002",
    customer: "Jane Smith",
    email: "jane@example.com",
    total: "$149.99",
    status: "pending",
    date: "2024-01-16"
  }
];

const mockCustomers = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    orders: 3,
    totalSpent: "$299.97",
    lastOrder: "2024-01-15"
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    orders: 1,
    totalSpent: "$149.99",
    lastOrder: "2024-01-16"
  }
];

const Dashboard = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("all");
  const [activeTab, setActiveTab] = useState("products");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const allTags = Array.from(new Set(mockProducts.flatMap(p => p.tags)));
  
  const filteredProducts = mockProducts.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = selectedTag === "all" || product.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "fulfilled": return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
      case "pending": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400";
      case "active": return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col space-y-4 sm:space-y-0 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Shopify Dashboard</h1>
            <p className="text-muted-foreground text-sm sm:text-base">Manage your store data and analytics</p>
          </div>
          <div className="text-xs sm:text-sm text-muted-foreground bg-muted px-3 py-2 rounded-lg">
            Store: vay0fw-bz
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card className="shadow-card hover:shadow-premium transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Total Products</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockProducts.length}</div>
              <p className="text-xs text-muted-foreground">Active products</p>
            </CardContent>
          </Card>
          
          <Card className="shadow-card hover:shadow-premium transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Recent Orders</CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockOrders.length}</div>
              <p className="text-xs text-muted-foreground">Last 30 days</p>
            </CardContent>
          </Card>
          
          <Card className="shadow-card hover:shadow-premium transition-shadow duration-300 sm:col-span-2 lg:col-span-1">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockCustomers.length}</div>
              <p className="text-xs text-muted-foreground">Registered users</p>
            </CardContent>
          </Card>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-border overflow-x-auto pb-2">
          {["products", "orders", "customers"].map((tab) => (
            <Button
              key={tab}
              variant={activeTab === tab ? "default" : "ghost"}
              onClick={() => setActiveTab(tab)}
              className={`capitalize min-w-fit px-4 py-2 h-10 rounded-lg whitespace-nowrap ${
                activeTab === tab ? "shadow-sm" : ""
              }`}
            >
              {tab}
            </Button>
          ))}
        </div>

        {/* Products Tab */}
        {activeTab === "products" && (
          <div className="space-y-4">
            {/* Search and Filter */}
            <div className="flex flex-col space-y-3 sm:space-y-0 sm:flex-row sm:gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12 rounded-xl"
                />
              </div>
              <div className="flex gap-2">
                <Select value={selectedTag} onValueChange={setSelectedTag}>
                  <SelectTrigger className="w-full sm:w-48 h-12 rounded-xl">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Filter by tag" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Tags</SelectItem>
                    {allTags.map((tag) => (
                      <SelectItem key={tag} value={tag}>
                        {tag}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                {/* View Mode Toggle */}
                <div className="flex border rounded-xl p-1 bg-muted/30">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className="h-10 w-10 p-0 rounded-lg"
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className="h-10 w-10 p-0 rounded-lg"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Products Display */}
            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredProducts.map((product) => (
                  <Card key={product.id} className="overflow-hidden shadow-card hover:shadow-premium transition-all duration-300 hover:scale-105">
                    <div className="aspect-square bg-muted relative rounded-t-lg overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                      />
                    </div>
                    <CardContent className="p-4 space-y-3">
                      <div>
                        <h3 className="font-semibold text-base line-clamp-2 leading-tight">{product.title}</h3>
                        <p className="text-sm text-muted-foreground truncate">
                          {product.handle}
                        </p>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-lg text-primary">{product.price}</span>
                        <Badge className={`${getStatusColor(product.status)} text-xs px-2 py-1 rounded-full`}>
                          {product.status}
                        </Badge>
                      </div>
                      
                      <div className="flex flex-wrap gap-1">
                        {product.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs px-2 py-0.5 rounded-full">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between pt-2">
                        <p className="text-sm text-muted-foreground">
                          Stock: {product.inventory}
                        </p>
                        <Button size="sm" className="h-8 px-3 rounded-lg text-xs">
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredProducts.map((product) => (
                  <Card key={product.id} className="shadow-card hover:shadow-premium transition-shadow duration-300">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                          <img
                            src={product.image}
                            alt={product.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0 space-y-2">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                            <h3 className="font-semibold text-base truncate">{product.title}</h3>
                            <div className="flex items-center space-x-2 mt-1 sm:mt-0">
                              <span className="font-bold text-primary">{product.price}</span>
                              <Badge className={`${getStatusColor(product.status)} text-xs`}>
                                {product.status}
                              </Badge>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {product.tags.map((tag) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <span>Stock: {product.inventory}</span>
                            <Button size="sm" className="h-8 px-3 rounded-lg">
                              View
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === "orders" && (
          <div className="space-y-4">
            {/* Mobile-first Order Cards */}
            <div className="block sm:hidden space-y-4">
              {mockOrders.map((order) => (
                <Card key={order.id} className="shadow-card hover:shadow-premium transition-shadow duration-300">
                  <CardContent className="p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-lg">{order.id}</span>
                      <Badge className={`${getStatusColor(order.status)} px-3 py-1 rounded-full`}>
                        {order.status}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <p className="font-medium">{order.customer}</p>
                        <p className="text-sm text-muted-foreground">{order.email}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-primary">{order.total}</span>
                        <span className="text-sm text-muted-foreground">{order.date}</span>
                      </div>
                    </div>
                    <Button className="w-full h-10 rounded-lg">
                      View Order Details
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Desktop Table */}
            <Card className="hidden sm:block shadow-card">
              <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Order ID</TableHead>
                        <TableHead>Customer</TableHead>
                        <TableHead>Total</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockOrders.map((order) => (
                        <TableRow key={order.id} className="hover:bg-muted/50">
                          <TableCell className="font-medium">{order.id}</TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">{order.customer}</div>
                              <div className="text-sm text-muted-foreground">
                                {order.email}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="font-semibold">{order.total}</TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(order.status)}>
                              {order.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{order.date}</TableCell>
                          <TableCell>
                            <Button size="sm" variant="outline" className="rounded-lg">
                              View
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Customers Tab */}
        {activeTab === "customers" && (
          <div className="space-y-4">
            {/* Mobile-first Customer Cards */}
            <div className="block sm:hidden space-y-4">
              {mockCustomers.map((customer) => (
                <Card key={customer.id} className="shadow-card hover:shadow-premium transition-shadow duration-300">
                  <CardContent className="p-4 space-y-3">
                    <div>
                      <h3 className="font-semibold text-lg">{customer.name}</h3>
                      <p className="text-sm text-muted-foreground">{customer.email}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Orders</p>
                        <p className="font-semibold">{customer.orders}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Total Spent</p>
                        <p className="font-semibold text-primary">{customer.totalSpent}</p>
                      </div>
                    </div>
                    <div className="text-sm">
                      <p className="text-muted-foreground">Last Order</p>
                      <p className="font-medium">{customer.lastOrder}</p>
                    </div>
                    <Button className="w-full h-10 rounded-lg">
                      View Profile
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Desktop Table */}
            <Card className="hidden sm:block shadow-card">
              <CardHeader>
                <CardTitle>Customer Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Orders</TableHead>
                        <TableHead>Total Spent</TableHead>
                        <TableHead>Last Order</TableHead>
                        <TableHead>Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockCustomers.map((customer) => (
                        <TableRow key={customer.id} className="hover:bg-muted/50">
                          <TableCell className="font-medium">{customer.name}</TableCell>
                          <TableCell>{customer.email}</TableCell>
                          <TableCell>{customer.orders}</TableCell>
                          <TableCell className="font-semibold text-primary">{customer.totalSpent}</TableCell>
                          <TableCell>{customer.lastOrder}</TableCell>
                          <TableCell>
                            <Button size="sm" variant="outline" className="rounded-lg">
                              View
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
