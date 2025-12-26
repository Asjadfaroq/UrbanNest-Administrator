#!/bin/bash

# Start UrbanNest Applications

echo "Starting UrbanNest API..."
cd urbannest-api
npm run dev &
API_PID=$!
echo "UrbanNest API started with PID $API_PID"

echo "Starting UrbanNest Web..."
cd ../urbannest-web
npm run dev &
WEB_PID=$!
echo "UrbanNest Web started with PID $WEB_PID"

echo "Both applications are running."
echo "Press CTRL+C to stop both applications."

trap "kill $API_PID $WEB_PID; exit" SIGINT SIGTERM

wait
