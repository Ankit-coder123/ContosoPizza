-- OPTIONAL. Only needed if you want to keep the old database "ContosoPizza" (without prices).
-- The app now uses a NEW database called ContosoPizzaV2 and creates it automatically.
-- Run this in SQL Server Object Explorer (right-click the database > New Query) to add the column to the old one.
USE ContosoPizza;
GO
IF COL_LENGTH('Pizzas', 'Price') IS NULL
    ALTER TABLE Pizzas ADD Price decimal(18,2) NOT NULL DEFAULT 0;
GO
UPDATE Pizzas SET Price = 349 WHERE Id = 1 AND Price = 0;
UPDATE Pizzas SET Price = 299 WHERE Id = 2 AND Price = 0;
GO
