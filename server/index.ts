import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";

const app = express();

declare module 'http' {
  interface IncomingMessage {
    rawBody: unknown
  }
}
app.use(express.json({
  verify: (req, _res, buf) => {
    req.rawBody = buf;
  }
}));
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  const server = await registerRoutes(app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err;
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  // ALWAYS serve the app on the port specified in the environment variable PORT
  // Other ports are firewalled. Default to 5000 if not specified.
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
  const requestedPortEnv = process.env.PORT;
  const initialPort = parseInt(requestedPortEnv || '5000', 10);

  const listenOnPort = (portToTry: number, attemptsRemaining: number) => {
    const listenOptions: any = {
      port: portToTry,
      host: "0.0.0.0",
    };
    if (process.platform !== "win32") {
      listenOptions.reusePort = true;
    }

    const onError = (err: any) => {
      if (err && err.code === 'EADDRINUSE') {
        // If user explicitly set PORT, do not auto-fallback; surface the error
        if (requestedPortEnv) {
          throw err;
        }
        if (attemptsRemaining > 0) {
          const nextPort = portToTry + 1;
          log(`port ${portToTry} in use, trying ${nextPort}`);
          server.off('error', onError);
          server.close(() => listenOnPort(nextPort, attemptsRemaining - 1));
          return;
        }
      }
      throw err;
    };

    server.once('error', onError);
    server.listen(listenOptions, () => {
      server.off('error', onError);
      log(`serving on port ${portToTry}`);
    });
  };

  // Try up to 20 ports when PORT is not specified (5000..5019)
  listenOnPort(initialPort, requestedPortEnv ? 0 : 20);
})();
