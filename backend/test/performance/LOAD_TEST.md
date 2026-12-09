# Load testing

Load testing is done here, using [Grafana K6](https://grafana.com/docs/k6/latest/set-up/install-k6/) as our load testing tool. It is NOT ran with PNPM, but rather directly from the command line here, using the k6 tool.

```bash
k6 run script.ts
```

We have two types of load test.

- A "soak test" type of test, which generates a relatively moderate load, but does it over the course of an hour.
- A "Breakpoint" test, attempting to find the limits of how muct concurrent traffic our system can handle. It gradually ramps up from 1 concurrent user making 1 request per second, and keeps going up to 10 000 users (and the same number of requests per second) after 30 minutes. The goal is to see if, how and when the application stops responding to every response in under 3 seconds, or fails to respond.
