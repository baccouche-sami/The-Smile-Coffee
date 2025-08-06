import express from "express";
import { storage } from "./storage";
import { getServerAlerts, createServerAlert, updateServerAlertStatus, deleteServerAlert } from "../client/src/lib/storyblok";

export function registerRoutes(app: express.Application) {
  // Existing routes
  app.get("/api/menu", async (req, res) => {
    try {
      const menuItems = await storage.getMenuItems();
      res.json(menuItems);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch menu" });
    }
  });

  app.post("/api/orders", async (req, res) => {
    try {
      const order = await storage.createOrder(req.body);
      res.json(order);
    } catch (error) {
      res.status(500).json({ error: "Failed to create order" });
    }
  });

  // Server alert routes using Storyblok
  app.post("/api/alert-server", async (req, res) => {
    try {
      const { tableNumber, message } = req.body;
      
      const result = await createServerAlert({
        tableNumber,
        message: message || `Table ${tableNumber} a besoin d'un serveur`
      });
      
      if (result.success) {
        res.json(result);
      } else {
        res.status(500).json({ error: result.error });
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to send alert" });
    }
  });

  app.get("/api/server-alerts", async (req, res) => {
    try {
      // Get alerts from localStorage (simulated Storyblok)
      const alerts = JSON.parse(global.localStorage?.getItem('serverAlerts') || '[]');
      res.json(alerts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch alerts" });
    }
  });

  app.put("/api/server-alerts/:id/status", async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      
      const result = await updateServerAlertStatus(parseInt(id), status);
      
      if (result.success) {
        res.json(result);
      } else {
        res.status(404).json({ error: result.error });
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to update alert status" });
    }
  });

  app.delete("/api/server-alerts/:id", async (req, res) => {
    try {
      const { id } = req.params;
      
      const result = await deleteServerAlert(parseInt(id));
      
      if (result.success) {
        res.json(result);
      } else {
        res.status(500).json({ error: result.error });
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to delete alert" });
    }
  });

  return app;
}
