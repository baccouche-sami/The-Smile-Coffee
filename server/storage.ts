import { 
  users, 
  menuItems, 
  orders, 
  type User, 
  type InsertUser, 
  type MenuItem, 
  type InsertMenuItem, 
  type Order, 
  type InsertOrder 
} from "@shared/schema";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getMenuItems(): Promise<MenuItem[]>;
  getMenuItemsByCategory(category: string): Promise<MenuItem[]>;
  createMenuItem(item: InsertMenuItem): Promise<MenuItem>;
  
  getOrders(): Promise<Order[]>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: number, status: string): Promise<Order | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private menuItems: Map<number, MenuItem>;
  private orders: Map<number, Order>;
  currentUserId: number;
  currentMenuItemId: number;
  currentOrderId: number;

  constructor() {
    this.users = new Map();
    this.menuItems = new Map();
    this.orders = new Map();
    this.currentUserId = 1;
    this.currentMenuItemId = 1;
    this.currentOrderId = 1;
    
    // Initialize with sample menu data
    this.initializeMenuData();
  }

  private initializeMenuData() {
    const sampleMenuItems: Omit<MenuItem, 'id'>[] = [
      // COFFEE
      { name: "Espresso", category: "COFFEE", price: "2.50", description: "Café espresso classique" },
      { name: "Cappuccino", category: "COFFEE", price: "3.80", description: "Café avec mousse de lait" },
      { name: "Latte", category: "COFFEE", price: "4.20", description: "Café au lait onctueux" },
      { name: "Americano", category: "COFFEE", price: "3.00", description: "Café allongé" },
      { name: "Macchiato", category: "COFFEE", price: "3.50", description: "Espresso marqué" },
      { name: "Mocha", category: "COFFEE", price: "4.50", description: "Café au chocolat" },
      
      // COCKTAIL
      { name: "Mojito", category: "COCKTAIL", price: "8.50", description: "Rhum, menthe, citron vert" },
      { name: "Piña Colada", category: "COCKTAIL", price: "9.00", description: "Rhum, ananas, coco" },
      { name: "Caipirinha", category: "COCKTAIL", price: "7.80", description: "Cachaça, citron vert" },
      { name: "Margarita", category: "COCKTAIL", price: "8.20", description: "Tequila, citron vert" },
      { name: "Cosmopolitan", category: "COCKTAIL", price: "9.50", description: "Vodka, cranberry" },
      { name: "Blue Lagoon", category: "COCKTAIL", price: "8.80", description: "Vodka, curaçao bleu" },
      
      // PETIT DEJEUNER
      { name: "Croissant", category: "PETIT DEJEUNER", price: "2.20", description: "Croissant au beurre" },
      { name: "Pain au Chocolat", category: "PETIT DEJEUNER", price: "2.50", description: "Viennoiserie au chocolat" },
      { name: "Tartine Avocat", category: "PETIT DEJEUNER", price: "6.80", description: "Pain complet, avocat" },
      { name: "Œufs Brouillés", category: "PETIT DEJEUNER", price: "7.50", description: "Œufs, pain grillé" },
      { name: "Pancakes", category: "PETIT DEJEUNER", price: "8.20", description: "Pancakes, sirop d'érable" },
      { name: "Granola Bowl", category: "PETIT DEJEUNER", price: "7.80", description: "Granola, fruits, yaourt" },
      
      // MILKSHAKE
      { name: "Vanilla Shake", category: "MILKSHAKE", price: "5.50", description: "Milkshake vanille" },
      { name: "Chocolate Shake", category: "MILKSHAKE", price: "5.80", description: "Milkshake chocolat" },
      { name: "Strawberry Shake", category: "MILKSHAKE", price: "6.00", description: "Milkshake fraise" },
      { name: "Oreo Shake", category: "MILKSHAKE", price: "6.50", description: "Milkshake Oreo" },
      { name: "Banana Shake", category: "MILKSHAKE", price: "5.80", description: "Milkshake banane" },
      { name: "Caramel Shake", category: "MILKSHAKE", price: "6.20", description: "Milkshake caramel" },
      
      // THE SMILE BOX
      { name: "Happy Box", category: "THE SMILE BOX", price: "12.50", description: "Sandwich, boisson, dessert" },
      { name: "Family Box", category: "THE SMILE BOX", price: "35.00", description: "Menu famille 4 personnes" },
      { name: "Sweet Box", category: "THE SMILE BOX", price: "8.80", description: "Assortiment de pâtisseries" },
      { name: "Healthy Box", category: "THE SMILE BOX", price: "14.20", description: "Salade, jus, fruit" },
    ];

    sampleMenuItems.forEach(item => {
      const id = this.currentMenuItemId++;
      this.menuItems.set(id, { ...item, id, description: item.description || null });
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getMenuItems(): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values());
  }

  async getMenuItemsByCategory(category: string): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values()).filter(
      item => item.category === category
    );
  }

  async createMenuItem(insertItem: InsertMenuItem): Promise<MenuItem> {
    const id = this.currentMenuItemId++;
    const item: MenuItem = { ...insertItem, id };
    this.menuItems.set(id, item);
    return item;
  }

  async getOrders(): Promise<Order[]> {
    return Array.from(this.orders.values());
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = this.currentOrderId++;
    const order: Order = { ...insertOrder, id, status: insertOrder.status || "pending" };
    this.orders.set(id, order);
    return order;
  }

  async updateOrderStatus(id: number, status: string): Promise<Order | undefined> {
    const order = this.orders.get(id);
    if (order) {
      const updatedOrder = { ...order, status };
      this.orders.set(id, updatedOrder);
      return updatedOrder;
    }
    return undefined;
  }
}

export const storage = new MemStorage();
