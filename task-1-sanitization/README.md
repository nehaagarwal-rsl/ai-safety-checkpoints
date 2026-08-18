# Task 1: Pre-Prompt Audit & Sanitization

## Objective

Sanitize legacy Node.js database connector code before providing it to an AI model.

## Sensitive Data Identified

1. Database password
2. Database connection URI
3. API key
4. Customer personally identifiable information (PII)

## Security Changes

- Removed hardcoded credentials.
- Replaced the database URI with `process.env.DATABASE_URI`.
- Removed the hardcoded API key.
- Removed customer PII from the AI prompt context.
- Removed logging of sensitive information.
- Refactored the database connection function to use async/await.

## Result

The sanitized version can safely be used as AI prompt context without exposing the original sensitive values.