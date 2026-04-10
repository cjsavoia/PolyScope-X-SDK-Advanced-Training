# Task 1: Connect to Container

<details>
<summary>Hint 1: Replace the backend Dockerfile</summary>

The default scaffold Dockerfile is a bare `alpine` image that does nothing.
Replace it with a Python-based image that copies your source code, exposes
the XMLRPC port, and runs the Python server as its entrypoint.

</details>

<details>
<summary>Hint 2: Add the Python XMLRPC server</summary>

Create `src/hello-world.py` inside the backend directory. Use the
`xmlrpc.server` module from the Python standard library. You need a
multithreaded server that listens on port **40405** and registers
functions for `set_text` and `get_text`.

</details>

<details>
<summary>Hint 3: Configure the manifest ingress</summary>

The `manifest.yaml` already declares the backend container, but it has
no ingress. You need to add an `ingress` block under the container entry
with an `id`, the `containerPort` matching your Python server, `protocol`
set to `http`, and a `proxyUrl`.

</details>

<details>
<summary>Hint 4: Add the XMLRPC client to the frontend</summary>

Create an `xmlrpc/` folder under `src/app/components/` with files for
a client class, a serializer, a deserializer, and types. The client
wraps `fetch()` calls with XML-RPC serialization so your Angular
components can call backend methods.

</details>

<details>
<summary>Hint 5: Initialize the XMLRPC client in the Application Node</summary>

In `my-daemon-application.component.ts`, use `ngOnChanges` to construct
the XMLRPC client URL via `this.applicationAPI.getContainerContributionURL()`.
The URL pattern is `${location.protocol}//${url}/`. After creating the
client, call `get_text` and log the result to verify the connection works.

</details>
