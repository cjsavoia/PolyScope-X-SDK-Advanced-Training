# PolyScope X Advanced Training - Solutions

This repository contains the cumulative solutions for the PolyScope X Advanced URCap Development Training.

## Repository Structure

- **`main`** branch: Starting scaffold and documentation
- **`solutions/v1`** branch: Cumulative solution history with one commit per task
- **Tags** on `solutions/v1`: `v1-task-00` through `v1-task-09`

## Task List

| Tag | Task | Description |
|-----|------|-------------|
| `v1-task-00` | Starting State | Blank URCap scaffold with Application Node, Program Node, Smart Skill, and Backend |
| `v1-task-01` | Connect to Container | Backend XMLRPC server, manifest ingress, XMLRPC client in frontend |
| `v1-task-02` | Set the Text in Container | Input field in Application Node, XMLRPC communication |
| `v1-task-03` | Connect Application and Program Nodes | Pull Application Node data into Program Node |
| `v1-task-04` | Add More Functionality | URScript preamble, radio buttons, checkbox, popup script |
| `v1-task-05` | Add Preview Dialog | Validation, preview dialog component, dialog button |
| `v1-task-06` | Fill Dialog with Data | Typed dialog data, dynamic program node label |
| `v1-task-07` | Translate URCap | i18n with English and Japanese translations |
| `v1-task-08` | Access the Robot Type | Safety service API integration |
| `v1-task-09` | Create Your Own Smart Skill | Smart Skill behavior and URScript |

## Usage

### View the solution after a specific task

```bash
git checkout v1-task-04
```

### See what changed for a specific task

```bash
git diff v1-task-03..v1-task-04
```

### Compare your work to the official solution

```bash
git diff HEAD..v1-task-04
```

## Build and Deploy

```bash
cd my-daemon
npm install
npm run build
npm run install-urcap
```

## Project Info

- **Vendor ID**: `urcaps-r-us`
- **URCap ID**: `my-daemon`
- **Frontend**: Angular
- **Backend**: Python XMLRPC server (Docker container)
