# API Endpoints Documentation

## User Endpoints

### GET /api/users
- **Description**: Retrieve all users.
- **Response**: List of user objects.

### POST /api/users
- **Description**: Create a new user.
- **Body**: JSON object with user details.
- **Response**: Newly created user object.

### GET /api/users/{id}
- **Description**: Retrieve user by ID.
- **Parameters**: `id` (integer) - User ID.
- **Response**: User object.

### PUT /api/users/{id}
- **Description**: Update user by ID.
- **Parameters**: `id` (integer) - User ID.
- **Body**: JSON object with updated user details.
- **Response**: Updated user object.

### DELETE /api/users/{id}
- **Description**: Delete user by ID.
- **Parameters**: `id` (integer) - User ID.
- **Response**: Success message or error.

## Project Endpoints

### GET /api/projects
- **Description**: Retrieve all projects.
- **Response**: List of project objects.

### POST /api/projects
- **Description**: Create a new project.
- **Body**: JSON object with project details.
- **Response**: Newly created project object.

### GET /api/projects/{id}
- **Description**: Retrieve project by ID.
- **Parameters**: `id` (integer) - Project ID.
- **Response**: Project object.

### PUT /api/projects/{id}
- **Description**: Update project by ID.
- **Parameters**: `id` (integer) - Project ID.
- **Body**: JSON object with updated project details.
- **Response**: Updated project object.

### DELETE /api/projects/{id}
- **Description**: Delete project by ID.
- **Parameters**: `id` (integer) - Project ID.
- **Response**: Success message or error.

## Resource Endpoints

### GET /api/resources
- **Description**: Retrieve all resources.
- **Response**: List of resource objects.

### POST /api/resources
- **Description**: Add a new resource.
- **Body**: JSON object with resource details.
- **Response**: Newly added resource object.

## Messaging Endpoints

### GET /api/messages
- **Description**: Retrieve all messages for a user.
- **Response**: List of message objects.

### POST /api/messages
- **Description**: Send a new message.
- **Body**: JSON object with message details.
- **Response**: Success message or error.

## Notifications Endpoints

### GET /api/notifications
- **Description**: Retrieve all notifications for a user.
- **Response**: List of notification objects.