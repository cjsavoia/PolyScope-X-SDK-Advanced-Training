import { PopupLevel, registerSmartSkillBehavior, ScriptBuilder, SmartSkillBehaviors } from '@universal-robots/contribution-api';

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
