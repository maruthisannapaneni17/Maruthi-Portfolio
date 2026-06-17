import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

// Simple, extremely robust memory-based rate limiter to guard /api/contact from spam bots
const ipRequestHistory = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute window
const MAX_REQUESTS_PER_WINDOW = 3;     // Max 3 requests per minute per IP

function rateLimiter(req: express.Request, res: express.Response, next: express.NextFunction) {
  const ip = req.ip || (req.headers['x-forwarded-for'] as string) || 'default-ip';
  const now = Date.now();
  
  const history = ipRequestHistory.get(ip);
  if (!history || now > history.resetTime) {
    ipRequestHistory.set(ip, {
      count: 1,
      resetTime: now + RATE_LIMIT_WINDOW_MS
    });
    return next();
  }
  
  if (history.count >= MAX_REQUESTS_PER_WINDOW) {
    console.warn(`[Rate Limiter] Blocked IP ${ip} - EXCEEDED MAX_REQUESTS_PER_WINDOW limit of ${MAX_REQUESTS_PER_WINDOW}`);
    return res.status(429).json({
      error: "Too many requests. Please wait a moment before trying again to prevent spam."
    });
  }
  
  history.count += 1;
  next();
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API route to securely proxy form submissions to Google Sheets and protect sensitive credentials
  app.post("/api/contact", rateLimiter, async (req: express.Request, res: express.Response) => {
    try {
      const { name, email, message, website } = req.body;
      
      // Honeypot check: if 'website' field is completed, it's a spambot since this input is invisible to human users
      if (website) {
        console.warn(`[Secure Gateway] Bot/Spam action intercepted via Honeypot field: "${website}"`);
        // Mimic successful submission so the bot thinks it succeeded and stops retrying
        return res.json({ 
          status: "success", 
          routed: "HONEY_SURROGATE",
          secured: true 
        });
      }
      
      const targetUrl = process.env.GOOGLE_SHEET_URL;
      
      if (targetUrl && targetUrl.trim()) {
        console.log(`[Secure Gateway] Routing submission to Google Sheets secure node...`);

        // Call the target Google Sheets Apps Script Web App url server-side
        const response = await fetch(targetUrl.trim(), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            message,
            timestamp: new Date().toISOString()
          })
        });

        console.log(`[Secure Gateway] Delivery transit completed with status: ${response.status}`);
        return res.json({ 
          status: "success", 
          routed: "GOOGLE_SHEETS",
          secured: true 
        });
      } else {
        // Safe backend fallback directly to Formspree email receiver (mlekrqoo -> maruthisannapaneni@gmail.com)
        console.log(`[Secure Gateway] No private Sheet URL configured in Secrets. Routing safely to Formspree fallback...`);
        const formspreeEndpoint = "https://formspree.io/f/mlekrqoo";
        
        const response = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            message
          })
        });

        if (response.ok) {
          return res.json({
            status: "success",
            routed: "FORMSPREE_MAILER",
            secured: true
          });
        } else {
          return res.status(response.status).json({
            error: "Standard mailer fallback failed."
          });
        }
      }
    } catch (error: any) {
      console.error("[Secure Gateway] Secure transit pipeline error:", error);
      return res.status(500).json({ error: "Pipeline failure during backend transmission", details: error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("[Vite Engine] Mounted responsive development asset pipelines.");
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log("[Vite Engine] Mounted production asset server.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[System Core] Server successfully running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
