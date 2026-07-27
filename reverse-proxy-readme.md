# NGINX Reverse Proxy + Load Balancing

This project shows how NGINX can work as a reverse proxy and load balancer
for multiple backend containers running in Docker.

---

## What this project does

- Runs two backend server instances (backend1 and backend2)
- Runs NGINX in its own container
- NGINX receives all requests and forwards /api traffic to the backend
  servers, switching between them one by one (round-robin load balancing)

---

## How it works

1. A request comes in to http://localhost/api
2. NGINX receives it first (NGINX is the only container exposed to the outside)
3. NGINX forwards the request to either backend1 or backend2
4. NGINX keeps switching between the two backends for each new request
   (this is called round-robin load balancing)
5. The backend replies with its instance name, so we can see which one answered


---

## How to run

1. Open a terminal in the project folder
2. Run:

  - docker compose up --build

3. This starts three containers: backend1, backend2, and nginx

---

## How to test load balancing

Open postman and run this command a few times:


GET http://localhost/api

You should see the instance value switching each time:

{"success":true,"instance":"Backend-1","message":"Response from backend server"}
{"success":true,"instance":"Backend-2","message":"Response from backend server"}
{"success":true,"instance":"Backend-1","message":"Response from backend server"}
{"success":true,"instance":"Backend-2","message":"Response from backend server"}


This proves that NGINX is balancing requests between the two backend
containers.

You can also check that NGINX itself is running:


- curl http://localhost/


Expected output: NGINX Working

---

## How to stop

- docker compose down