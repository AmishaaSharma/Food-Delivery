# Food Delivery Application

A modern, full-stack food delivery application built with Spring Boot backend and responsive Bootstrap frontend.

## 🚀 Features

### Backend Features
- **RESTful API** with Spring Boot
- **JPA/Hibernate** for database operations
- **MySQL** database integration
- **Swagger/OpenAPI** documentation
- **CORS** configuration for cross-origin requests
- **Exception handling** with custom exceptions
- **Validation** using Bean Validation
- **Authentication** system with session management

### Frontend Features
- **Responsive Design** using Bootstrap 5
- **Modern UI/UX** with smooth animations and transitions
- **Interactive Components** including modals, forms, and notifications
- **Shopping Cart** functionality with localStorage persistence
- **User Authentication** with login/signup modals
- **Real-time Updates** for cart and user status
- **Mobile-friendly** design

### Core Functionality
- **Restaurant Management** - Add, update, delete, and view restaurants
- **Menu Management** - Manage food items with categories
- **Customer Management** - User registration and profile management
- **Order Management** - Shopping cart and checkout process
- **Category Management** - Organize food items by categories

## 🛠️ Technology Stack

### Backend
- **Java 8**
- **Spring Boot 2.7.4**
- **Spring Data JPA**
- **MySQL Database**
- **Maven** for dependency management
- **Swagger 3.0** for API documentation

### Frontend
- **HTML5**
- **CSS3** with custom animations
- **JavaScript (ES6+)**
- **Bootstrap 5.3.0**
- **Font Awesome 6.0.0** for icons

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Java 8** or higher
- **Maven 3.6** or higher
- **MySQL 8.0** or higher
- **Git** for version control

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd Food_Delivery_App
```

### 2. Database Setup
1. Create a MySQL database named `foodapp`
2. Update the database configuration in `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/foodapp
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### 3. Build and Run
```bash
# Clean and compile the project
mvn clean compile

# Run the application
mvn spring-boot:run
```

The application will start on `http://localhost:8008`

### 4. Access the Application
- **Web Interface**: http://localhost:8008
- **API Documentation**: http://localhost:8008/swagger-ui/

## 📁 Project Structure

```
Food_Delivery_App/
├── src/
│   ├── main/
│   │   ├── java/com/foodapp/
│   │   │   ├── config/           # Configuration classes
│   │   │   ├── controller/       # REST controllers
│   │   │   ├── model/           # Entity classes
│   │   │   ├── repository/      # Data access objects
│   │   │   ├── service/         # Business logic
│   │   │   ├── exceptions/      # Custom exceptions
│   │   │   └── auth*/           # Authentication related classes
│   │   └── resources/
│   │       ├── static/          # Frontend files
│   │       │   ├── css/         # Stylesheets
│   │       │   ├── js/          # JavaScript files
│   │       │   └── index.html   # Main HTML file
│   │       └── application.properties
│   └── test/                    # Test files
├── pom.xml                      # Maven configuration
└── README.md                    # This file
```

## 🔧 API Endpoints

### Authentication
- `POST /login` - User login
- `POST /signup` - User registration
- `PATCH /logout` - User logout

### Restaurants
- `GET /restaurant/view/all` - Get all restaurants
- `GET /restaurant/view/{id}` - Get restaurant by ID
- `POST /restaurant/add` - Add new restaurant
- `PUT /restaurant/update` - Update restaurant
- `DELETE /restaurant/remove/{id}` - Delete restaurant

### Items
- `GET /item/viewall` - Get all menu items
- `GET /item/view/{id}` - Get item by ID
- `POST /item/add` - Add new item
- `PUT /item/update` - Update item
- `DELETE /item/remove/{id}` - Delete item

### Customers
- `GET /customer/view/{id}` - Get customer by ID
- `POST /customer/add` - Add new customer
- `PUT /customer/update` - Update customer
- `DELETE /customer/remove/{id}` - Delete customer

### Categories
- `GET /category/viewall` - Get all categories
- `GET /category/view/{id}` - Get category by ID
- `POST /category/add` - Add new category
- `PUT /category/update` - Update category
- `DELETE /category/remove/{id}` - Delete category

### Cart & Orders
- `POST /cart/add` - Add item to cart
- `GET /cart/view/{customerId}` - View customer cart
- `DELETE /cart/remove/{customerId}/{itemId}` - Remove item from cart
- `POST /order/add` - Place order
- `GET /order/view/{customerId}` - View customer orders

## 🎨 Frontend Features

### Responsive Design
- Mobile-first approach
- Bootstrap 5 grid system
- Custom CSS animations and transitions
- Modern gradient backgrounds and shadows

### Interactive Components
- **Navigation Bar** - Fixed top navigation with cart counter
- **Hero Section** - Attractive landing page with call-to-action buttons
- **Restaurant Cards** - Hover effects and smooth animations
- **Menu Items** - Category badges and add-to-cart functionality
- **Shopping Cart** - Modal with quantity controls and total calculation
- **Login/Signup Modals** - Form validation and user feedback

### User Experience
- **Smooth Scrolling** - Navigation between sections
- **Loading States** - Visual feedback during API calls
- **Notifications** - Toast messages for user actions
- **Local Storage** - Persistent cart and user session
- **Error Handling** - Graceful fallbacks and user-friendly messages

## 🔒 Security Features

- **CORS Configuration** - Proper cross-origin request handling
- **Input Validation** - Bean validation on all inputs
- **Exception Handling** - Custom exception classes and global handler
- **Session Management** - User authentication and authorization

## 🧪 Testing

Run the tests using Maven:
```bash
mvn test
```

## 📝 Configuration

### Application Properties
Key configuration options in `application.properties`:

```properties
# Server Configuration
server.port=8008

# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/foodapp
spring.datasource.username=root
spring.datasource.password=root

# JPA Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

# Swagger Configuration
spring.mvc.pathmatch.matching-strategy=ANT_PATH_MATCHER
```

## 🚀 Deployment

### Local Development
```bash
mvn spring-boot:run
```

### Production Build
```bash
mvn clean package
java -jar target/Food_Delivery_App-0.0.1-SNAPSHOT.jar
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Food Delivery Team** - Initial work

## 🙏 Acknowledgments

- Bootstrap for the responsive framework
- Font Awesome for the icons
- Unsplash for the sample images
- Spring Boot community for the excellent framework

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the API documentation at `/swagger-ui/`

---

**Note**: This is a demonstration application. For production use, additional security measures, error handling, and testing should be implemented. 