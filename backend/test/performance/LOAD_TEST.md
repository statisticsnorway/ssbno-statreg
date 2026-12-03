# Load testing

Load testing is done here, using [Grafana K6](https://grafana.com/docs/k6/latest/set-up/install-k6/) as our load testing tool. It is NOT ran with PNPM, but rather directly from the command line here, using the k6 tool.

```bash
k6 run script.ts
```
