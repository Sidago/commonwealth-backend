#!/bin/bash

HOST="${1:-http://localhost:6201}"

echo "Checking Strapi API at $HOST..."
echo ""

# Health check
STATUS=$(curl -s -o /dev/null -w "%{http_code}" "$HOST/_health")
if [ "$STATUS" = "204" ]; then
  echo "  ✓ Health   $_health → $STATUS (OK)"
else
  echo "  ✗ Health   /_health → $STATUS (FAIL)"
fi

# Admin panel
STATUS=$(curl -s -o /dev/null -w "%{http_code}" "$HOST/admin")
echo "  Admin panel /admin → $STATUS"

# API root
STATUS=$(curl -s -o /dev/null -w "%{http_code}" "$HOST/api")
echo "  API root    /api   → $STATUS"

echo ""
