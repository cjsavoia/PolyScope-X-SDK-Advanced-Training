# my-daemon-smartskill.behavior.worker.ts

## Import PopupLevel

```typescript
import {
    PopupLevel, registerSmartSkillBehavior, ScriptBuilder, SmartSkillBehaviors
} from '@universal-robots/contribution-api';
```

## Add a popup in startExecution

Replace the empty `ScriptBuilder` return with a real popup call:

```typescript
startExecution: (instance) => {
    const builder = new ScriptBuilder();
    builder.popup('hello my daemon smartskill', 'my-daemon-title', PopupLevel.INFO, true);
    return builder;
},
```

## Complete cleaned-up behavior worker

For reference, here is the full behavior worker with the commented-out
Teach mode code removed:

```typescript
import {
    PopupLevel, registerSmartSkillBehavior, ScriptBuilder, SmartSkillBehaviors
} from '@universal-robots/contribution-api';

const behaviors: SmartSkillBehaviors = {
    factory: () => {
        return {
            type: 'urcaps-r-us-my-daemon-my-daemon-smartskill',
            name: 'My Daemon Smartskill',
            parameters: {
            },
        };
    },

    startExecution: (instance) => {
        const builder = new ScriptBuilder();
        builder.popup('hello my daemon smartskill', 'my-daemon-title', PopupLevel.INFO, true);
        return builder;
    },

    stopExecution: (instance) => {
        return new ScriptBuilder();
    },
};

registerSmartSkillBehavior(behaviors);
```
