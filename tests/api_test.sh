#!/bin/bash
BASE_URL="http://localhost:3000/api"

echo "=== Testing Registration ==="
REG_RES=$(curl -s -X POST $BASE_URL/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "password123"}')

echo $REG_RES
TOKEN=$(echo $REG_RES | grep -o '"token":"[^"]*' | cut -d'"' -f4)

if [ -z "$TOKEN" ]; then
  echo "Failed to register or get token (maybe user already exists?). Trying login..."
  LOGIN_RES=$(curl -s -X POST $BASE_URL/auth/login \
    -H "Content-Type: application/json" \
    -d '{"username": "testuser", "password": "password123"}')
  echo $LOGIN_RES
  TOKEN=$(echo $LOGIN_RES | grep -o '"token":"[^"]*' | cut -d'"' -f4)
fi

echo "Token: $TOKEN"

echo -e "\n=== Testing GET Daily Quote ==="
curl -s -X GET $BASE_URL/quotes/daily \
  -H "Authorization: Bearer $TOKEN"

echo -e "\n\n=== Testing Emojify Transform ==="
curl -s -X POST $BASE_URL/emojify/transform \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"text": "I will deploy the database and fix the bug in the code."}'

echo -e "\n\n=== Health Check ==="
curl -s $BASE_URL/health

echo -e "\nAll tests completed."
