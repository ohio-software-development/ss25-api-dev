/**
 * Express.js middleware to help you debug incoming HTTP requests.
 * Logs method, URL, status code, response time, and client IP address.
 * 
 * You do not need to modify this file to complete the Software Speedrun 25 project.
 */
export function requestLogger(req, res, next) {
  const start = new Date();
  const time = start.toTimeString().split(" ")[0]; // "HH:MM:SS"

  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(
      `[${time}] ${req.method} ${req.originalUrl} ` +
      `-> ${res.statusCode} (${duration}ms) from ${req.ip}`
    );
  });

  next();
}