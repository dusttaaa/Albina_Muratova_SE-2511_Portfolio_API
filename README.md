
# Assignment 2: Web Application Architecture with Express

## Personal Portfolio Management System

Student: Albina Muratova  
Group: SE-2511  
Course: Web Technologies 2

## 1. Objective

The goal of this assignment was to develop a Personal Portfolio Management API using Node.js and Express.js. I focused on MVC architecture, modular routing, CRUD operations, middleware, and error handling. I also tested the API using Postman.

## 2. Project Setup

First, I created a project folder called portfolio-management-api and opened it in Visual Studio Code. I initialized the Node.js project and installed Express using the following commands:

npm init -y

npm install express

![Project Setup](screenshots/01_project_setup.png)

## 3. Express Server

I created app.js to configure the application and server.js to start the server on port 3000. I used express.json() to process incoming JSON requests. To start the server, I used: node server.js. The server successfully started at http://localhost:3000.

![Running Server](screenshots/02_running_server.png)

## 4. MVC Architecture

I separated the application into models, controllers, routes, and middleware to keep the code organized.

### Project Structure

![Project Structure](screenshots/03_project_structure.png)

### 4.1. Model

In profileModel.js, I used a JavaScript array to store profiles and implemented functions for retrieving, creating, updating, and deleting data. Each profile contains an ID, name, email, professional title, and biography.

![Profile Model](screenshots/04_profile_model.png)

### 4.2. Controller

The profileController.js file handles incoming requests, communicates with the model, and returns JSON responses with appropriate HTTP status codes.

![Profile Controller](screenshots/05_profile_controller.png)

### 4.3. Modular Routing

I used express.Router() in profileRoutes.js to connect HTTP methods to controller functions. All profile routes use the /api/profiles prefix.

![Profile Routes](screenshots/06_profile_routes.png)

## 5. API Endpoints

The application supports the following CRUD operations:

GET /api/profiles — retrieve all profiles.

GET /api/profiles/:id — retrieve a specific profile.

POST /api/profiles — create a new profile.

PUT /api/profiles/:id — update an existing profile.

DELETE /api/profiles/:id — delete a profile.

## 6. Middleware and Error Handling

I created validateProfile.js to check required fields and email format before creating or updating profiles. I also implemented validateId.js to ensure that profile IDs are positive integers.

![Profile Validation](screenshots/07_profile_validation.png)

![ID Validation](screenshots/08_id_validation.png)

The API uses the following HTTP status codes:

200 OK — successful request.

201 Created — profile successfully created.

204 No Content — profile successfully deleted.

400 Bad Request — invalid input.

404 Not Found — requested profile does not exist.

Error messages are returned in JSON format.

## 7. API Testing with Postman

I created a Postman collection called Portfolio Management AP` and used the baseUrl variable to store the server address. I tested both valid and invalid requests to check the API functionality.

### 7.1. Get All Profiles

I sent a GET request to retrieve all available profiles. The server returned 200 OK and a JSON array.

![Get All Profiles](screenshots/09_get_all_profiles.png)

### 7.2. Get Profile by ID

I retrieved a specific profile using its ID. The server returned 200 OK.

![Get Profile by ID](screenshots/10_get_profile_by_id.png)

### 7.3. Profile Not Found

I requested a profile with ID 99. Since it did not exist, the server returned 404 Not Found.

![Profile Not Found](screenshots/11_profile_not_found.png)

### 7.4. Create Profile

I created a new profile using a POST request. The server returned the new profile with 201 Created.

![Create Profile](screenshots/12_create_profile.png)

### 7.5. Invalid Profile Data

I sent a POST request with an empty name to check field validation. The server returned 400 Bad Request.

![Invalid Profile Data](screenshots/13_invalid_profile_data.png)

### 7.6. Invalid Email

I entered an incorrect email address. The validation middleware rejected the request with 400 Bad Request.

![Invalid Email](screenshots/14_invalid_email.png)

### 7.7. Update Profile

I updated the professional title and biography of an existing profile using a PUT request. The server returned 200 OK.

![Update Profile](screenshots/15_update_profile.png)

### 7.8. Update Non-existing Profile

I attempted to update a profile with ID 99 and received 404 Not Found.

![Update Non-existing Profile](screenshots/16_update_non_existing.png)

### 7.9. Invalid Update Data

I sent a PUT request with an empty professional title. The server returned 400 Bad Request.

![Invalid Update Data](screenshots/17_invalid_update_data.png)

### 7.10. Delete Profile

I deleted a profile with ID 2. The server returned 204 No Content, confirming successful deletion.

![Delete Profile](screenshots/18_delete_profile.png)

### 7.11. Verify Profile Deletion

I sent another GET request for the deleted profile and received 404 Not Found.

![Verify Profile Deletion](screenshots/19_verify_deletion.png)

### 7.12. Delete Non-existing Profile

I attempted to delete a profile that did not exist. The server returned 404 Not Found.

![Delete Non-existing Profile](screenshots/20_delete_non_existing.png)

### 7.13. Invalid Profile ID

I used `abc` instead of a numeric ID. The ID validation middleware returned 400 Bad Request with an appropriate error message.

![Invalid Profile ID](screenshots/21_invalid_profile_id.png)

## 8. Postman Collection

After testing the API, I exported the Postman collection in JSON format and saved it in the project folder. The collection contains 13 requests covering CRUD operations, validation, and error handling.

![Exported Postman Collection](screenshots/22_postman_collection.png)

## 9. How to Run the Project

Start the server: node server.js

Import the provided Postman collection.

Set baseUrl to http://localhost:3000 and test the endpoints.

Since profiles are stored in an array, restarting the server restores the initial data.

## 10. Conclusion

During this assignment, I learned how to build a REST API and organize a backend project using MVC architecture. Working with Postman helped me understand HTTP methods, status codes, and the importance of input validation. I also learned the difference between an invalid profile ID and a profile that does not exist.This assignment gave me practical experience with Express.js and helped me better understand how backend applications work.
