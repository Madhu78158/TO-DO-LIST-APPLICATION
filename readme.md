TO DO LIST APPLICATION:

First Version (v1):

The main responsibilities of TO-DO LIST APPLICATION:

1. User Can Sign Up and Login to the Application (without any authentication)
2. Once the User is mastered in the database -> User Can Add,Delete and Update the tasks 

Second Version (v2):

The main responsibilities of TO-DO LIST APPLICATION:

1. User can Sign Up and Login to the Application  (Authentication : Session Based - Stateful Authentication)
2. Once the user logs is mastered in database -> user is able to create,update and delete tasks

Third Version (v3):

The main responsibilities of TO-DO LIST APPLICATION:

1. User can Sign Up and Login to the Application (Authentication : JWT - Stateless Authentication)
2. Once the user logs is mastered in database -> user is able to create,update and delete tasks




-----------------------------------------------------------------------------------------------------------------


Core Entities :

The entities which you can observe from requirement gathering is :

1. User
2. Task

User : This can be modelled as

User : 
    id : UUID

    Name: String (Required,Mutable)
    Email : String (Required)
    Phone : String (Required)
    dob  : Date (Optional)
    Address : String (Optional)
    Gender : ENUM [MALE,FEMALE,OTHER] (Required)
    passwordHash : String (Hashed)

    createdAt : DateTime
    updatedAt : DateTime

Task : This can be modelled as

Task :    
    id : UUID
    userId : UUID (Foreign Key)

    Title : String (Required)
    Description : String (Optional)
    dueDate : DateTime (Required)
    Priority : ENUM [LOW,MED,HIGH] (Optional)
    Remainder : String or Date (Optional)

    createdAt : DateTime
    updatedAt : DateTime




-----------------------------------------------------------------------------------------------------------------




Lessons Leaned :

1. Alway store metadata for the entities for auditing 
2. Unique Identifier (How Did I forget) : is always included for any entity 
3. Foreign key for the relationship between entities
4. Constrain Data wherver possbile Eg: Gender, Priority etc...

Tomorrow (24-02-2026) 

Learn : Entity Life Cycle (Task and User) 

Task LifeCycle : CREATED -> PENDING -> COMPLETED -> ARCHIVED


Improvements Needed :

1. Application logs (can be stored in files and then logged into centralised log storage like ELK)
2. Audit logs (must be stored in DB : because audit logs indicate the changes in the business data)
3. Authentication Middleware


Installed Librarires:

    express → backend server

    sequelize → ORM

    mysql2 → MySQL driver (required by Sequelize)

    dotenv → env variables

    uuid → generate IDs

    bcrypt → password hashing

    jsonwebtoken → authentication