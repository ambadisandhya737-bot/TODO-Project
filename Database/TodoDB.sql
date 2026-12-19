-- =============================================
-- TodoManagementSystem - Database Script
-- Database: TodoDB
-- Table: Tasks
-- =============================================

IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = N'TodoDB')
BEGIN
    CREATE DATABASE TodoDB;
END
GO

USE TodoDB;
GO

IF NOT EXISTS (
    SELECT * FROM sys.objects
    WHERE object_id = OBJECT_ID(N'[dbo].[Tasks]') AND type in (N'U')
)
BEGIN
    CREATE TABLE [dbo].[Tasks] (
        [Id]          INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        [Title]       NVARCHAR(100)     NOT NULL,
        [Description] NVARCHAR(500)     NULL,
        [IsCompleted] BIT               NOT NULL DEFAULT 0,
        [CreatedDate] DATETIME          NOT NULL DEFAULT GETDATE()
    );
END
GO

-- Insert sample starter tasks only if the table is empty
IF NOT EXISTS (SELECT 1 FROM [dbo].[Tasks])
BEGIN
    INSERT INTO [dbo].[Tasks] ([Title], [Description], [IsCompleted], [CreatedDate])
    VALUES
        (N'Set up development environment', N'Install Git, Node.js, Angular CLI, .NET SDK, and SQL Server.', 1, GETDATE()),
        (N'Create TodoDB database', N'Run the TodoDB.sql script to create the Tasks table.', 1, GETDATE()),
        (N'Build ASP.NET Core Web API', N'Implement CRUD endpoints and test them in Swagger.', 0, GETDATE()),
        (N'Build Angular frontend', N'Connect Task List, Task Form, and Task Item components to the API.', 0, GETDATE());
END
GO

SELECT * FROM [dbo].[Tasks];
GO
