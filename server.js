import express from "express";
import cors from "cors";
import { requestLogger } from "./logger.js";

const app = express()
app.use(cors()); // Don't Touch: Enable CORS for all routes 
app.use(express.json()); // Don't Touch: Parse JSON request bodies automatically
app.use(express.urlencoded({ extended: true })); // Don't Touch: Parse URL-encoded request bodies automatically
app.use(requestLogger) // Don't Touch: Request logging middleware to help with debugging

// === ROUTES ===
/**
 * This is just and example route.
 * You can implement specific HTTP methods with the following syntax:
 * - app.get           - GET
 * - app.post          - POST
 * - app.<http method> - you get the picture...
 * 
 * Next define the endpoint with the string argument.
 * - '/' the root endpoint -> localhost:3000/
 * - '/my-new-endpoint'    -> localhost:3000/my-new-endpoint
 * - '/my/nested/endpoint' -> localhost:3000/my/nested/endpoint (works the same!)
 * 
 * Finally, before you can write any code you need to define a function to handle-
 * the request. Use the same format '(request, response) => { }' to create that
 * function inline.
 * 
 * If your interested, its called a 'lambda' or 'anonymous' function.
 */
app.get('/', (req, res) => {
  // Use 'res' to modify the response. 
  // You can chain them! Set status code of 200 and send JSON data.
  res.status(200).json({ message: 'Hello World!' })

  // res.send(), res.json(), or res.end() can be used to end the response.
  // If you don't the request will 'hang' until it times out.
})

/**
 * Start adding your own routes below this line
 */
// Try testing this one using curl or postman
/**
  curl -X POST localhost:3000/two \
  -H 'Content-Type: application/json' \
  -d '{"message": "Hello API"}'
 */
app.post('/two', (req, res) => {
  // Access request data in the req.body object
  console.log('Request Body:', req.body)
  res.status(200).json({ message: 'Hello Client' })
})


// === START SERVER ===
// `app.listen` must be the last line in this file
const port = 3000
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
  console.log(`Visit http://localhost:${port}/ to see the app`)
})