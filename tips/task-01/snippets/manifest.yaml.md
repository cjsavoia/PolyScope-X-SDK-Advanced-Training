# manifest.yaml

## Add ingress to the backend container

Add the `ingress` block under the existing `containers` entry so the frontend
can reach the Python XMLRPC server through the PolyScope proxy:

```yaml
containers:
- id: "my-daemon-backend"
  image: "my-daemon-backend:latest"
  ingress:
  - id: xmlrpc
    containerPort: 40405
    protocol: http
    proxyUrl: /
```
