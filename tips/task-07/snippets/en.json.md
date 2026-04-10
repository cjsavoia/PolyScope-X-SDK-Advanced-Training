# en.json

## Full English translation structure

Update `src/assets/i18n/en.json` — add keys for the Program Node UI
strings and tree labels under `program.tree.nodes`:

```json
{
    "application": {
        "nodes": {
            "urcaps-r-us-my-daemon-my-daemon-application": {
                "title": "My Daemon Application",
                "supportiveText": "My Daemon Application - Supportive Text"
            }
        }
    },
    "program": {
        "tree": {
            "nodes": {
                "urcaps-r-us-my-daemon-my-daemon-program": "My Daemon Program",
                "blocking?": "Blocking?",
                "blocking": "Blocking",
                "non-blocking": "Non-blocking",
                "more": "More",
                "choose-type-of-popup": "Choose type of Popup:",
                "node-title": "PopupType: {{titleInfo}}",
                "execution-halt": "Execution will halt",
                "execution-continue": "Execution will continue"
            }
        }
    },
    "smart-skills": {
        "urcaps-r-us-my-daemon-my-daemon-smartskill": {
            "title": "My Daemon Smartskill"
        }
    }
}
```
