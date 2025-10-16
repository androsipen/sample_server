# Sample Node.js Backend Server

A simple Node.js backend server built with Express.js featuring hardcoded sample data and RESTful API endpoints.

## Features

- **Express.js** framework for building web APIs
- **CORS** enabled for cross-origin requests
- **JSON** request/response handling
- **RESTful API** endpoints for Users, Products, and Orders
- **Sample hardcoded data** for testing
- **Error handling** middleware
- **Query parameters** support for filtering

## Sample Data

The server includes three collections of sample data:

### Users
- John Doe (john.doe@example.com)
- Jane Smith (jane.smith@example.com)
- Bob Johnson (bob.johnson@example.com)

### Products
- Laptop ($999.99) - Electronics
- Smartphone ($699.99) - Electronics
- Coffee Maker ($89.99) - Appliances
- Running Shoes ($129.99) - Sports

### Orders
- Sample orders linking users to products with quantities and status

## API Endpoints

### Base URL
```
http://localhost:3000
```

### Users API (`/api/users`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get user by ID |
| POST | `/api/users` | Create new user |
| PUT | `/api/users/:id` | Update user by ID |
| DELETE | `/api/users/:id` | Delete user by ID |

**Example POST request:**
```json
{
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "age": 28,
  "city": "Boston"
}
```

### Products API (`/api/products`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products (supports `?category=Electronics&inStock=true`) |
| GET | `/api/products/:id` | Get product by ID |
| POST | `/api/products` | Create new product |

**Example POST request:**
```json
{
  "name": "Wireless Headphones",
  "price": 199.99,
  "category": "Electronics",
  "inStock": true,
  "description": "High-quality wireless headphones"
}
```

### Orders API (`/api/orders`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/orders` | Get all orders (supports `?userId=1&status=pending`) |
| GET | `/api/orders/:id` | Get order by ID |
| POST | `/api/orders` | Create new order |

**Example POST request:**
```json
{
  "userId": 1,
  "productId": 2,
  "quantity": 1
}
```

## Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

3. **Server will start on:**
   ```
   http://localhost:3000
   ```

## Testing the API

### Using curl

**Get all users:**
```bash
curl http://localhost:3000/api/users
```

**Create a new user:**
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","age":25,"city":"Test City"}'
```

**Get products by category:**
```bash
curl "http://localhost:3000/api/products?category=Electronics"
```

**Create an order:**
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"userId":1,"productId":1,"quantity":2}'
```

### Using a REST client

You can also test the API using tools like:
- **Postman**
- **Insomnia**
- **Thunder Client** (VS Code extension)
- **curl** (command line)

## Response Format

All API responses follow this format:

**Success Response:**
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation completed successfully"
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error description"
}
```

## Dependencies

- **express**: Web framework for Node.js
- **cors**: Cross-Origin Resource Sharing middleware
- **nodemon**: Development dependency for auto-restarting the server

## Digital Ocean Deployment

This application is ready for deployment on Digital Ocean using Docker containers.

### Prerequisites

1. **Digital Ocean Account** - Sign up at [digitalocean.com](https://digitalocean.com)
2. **Droplet** - Create a Ubuntu 20.04+ droplet
3. **Docker** - Install Docker and Docker Compose on your droplet

### Quick Deployment

1. **Upload your code to Digital Ocean:**
   ```bash
   # Using SCP to upload files
   scp -r . root@YOUR_DROPLET_IP:/root/nodejs-app
   
   # Or use Git
   git clone YOUR_REPO_URL
   cd YOUR_REPO_NAME
   ```

2. **SSH into your droplet:**
   ```bash
   ssh root@YOUR_DROPLET_IP
   ```

3. **Install Docker (if not already installed):**
   ```bash
   curl -fsSL https://get.docker.com -o get-docker.sh
   sh get-docker.sh
   curl -L "https://github.com/docker/compose/releases/download/1.29.2/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
   chmod +x /usr/local/bin/docker-compose
   ```

4. **Deploy the application:**
   ```bash
   cd /root/nodejs-app
   ./deploy.sh
   ```

### Manual Deployment Steps

If you prefer manual deployment:

```bash
# Build and start the application
docker-compose up -d

# Check if it's running
docker-compose ps

# View logs
docker-compose logs -f
```

### Configuration

The application will run on port 3005 by default. To change the port:

1. **Update docker-compose.yml:**
   ```yaml
   ports:
     - "YOUR_PORT:3005"
   ```

2. **Update server.js:**
   ```javascript
   const PORT = process.env.PORT || YOUR_PORT;
   ```

### Firewall Configuration

Make sure to open the port in your Digital Ocean firewall:

```bash
# Using UFW (Ubuntu Firewall)
sudo ufw allow 3005
sudo ufw enable
```

### Domain Setup (Optional)

To use a custom domain:

1. **Point your domain to your droplet's IP**
2. **Use a reverse proxy like Nginx:**
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
       
       location / {
           proxy_pass http://localhost:3005;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
       }
   }
   ```

### Monitoring and Maintenance

- **View logs:** `docker-compose logs -f`
- **Restart app:** `docker-compose restart`
- **Stop app:** `docker-compose down`
- **Update app:** Pull latest code and run `docker-compose up -d --build`

### Cost Optimization

- **Use Digital Ocean App Platform** for easier deployment
- **Set up auto-scaling** based on traffic
- **Use Digital Ocean Spaces** for file storage if needed
- **Monitor usage** with Digital Ocean monitoring tools

## License

MIT License
