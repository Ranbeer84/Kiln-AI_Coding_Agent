-- Runs once, when the Postgres data volume is first created.
-- The primary database (kiln) is created by POSTGRES_DB.
-- A second database is reserved for integration tests so they never touch dev data.
CREATE DATABASE kiln_test;
