/// <reference lib="webworker" />
import {
    InsertionContext,
    OptionalPromise,
    ProgramBehaviors,
    ProgramNode,
    registerProgramBehavior,
    ScriptBuilder,
    ValidationContext,
    ValidationResponse
} from '@universal-robots/contribution-api';
import { MyDaemonProgramNode } from './my-daemon-program.node';

const createProgramNodeLabel = (node: MyDaemonProgramNode): OptionalPromise<string> => 'My Daemon Program';

const createProgramNode = (): OptionalPromise<MyDaemonProgramNode> => ({
    type: 'urcaps-r-us-my-daemon-my-daemon-program',
    version: '1.0.0',
    lockChildren: false,
    allowsChildren: false,
    parameters: {
        popupType: 'Info',
        blocking: false,
    },
});

const generateScriptCodeBefore = (node: MyDaemonProgramNode): OptionalPromise<ScriptBuilder> => {
    const builder = new ScriptBuilder();
    builder.assign('my_daemon_message', `my_daemon.get_text()`);
    builder.addStatements(
        `popup(my_daemon_message,"Title",${node.parameters.popupType === "Warning" ? "True" : "False"},${node.parameters.popupType === "Error" ? "True" : "False"},${node.parameters.blocking === true ? "True" : "False"})`
    );
    return builder;
};

const generateScriptCodeAfter = (node: MyDaemonProgramNode): OptionalPromise<ScriptBuilder> => new ScriptBuilder();

const generatePreambleScriptCode = (node: MyDaemonProgramNode): OptionalPromise<ScriptBuilder> => new ScriptBuilder();

const validate = (node: MyDaemonProgramNode, validationContext: ValidationContext): OptionalPromise<ValidationResponse> => ({
    isValid: true
});

const allowChildInsert = (node: ProgramNode, childType: string): OptionalPromise<boolean> => true;

const allowedInsert = (insertionContext: InsertionContext): OptionalPromise<boolean> => true;

const nodeUpgrade = (loadedNode: ProgramNode): ProgramNode => loadedNode;

const behaviors: ProgramBehaviors = {
    programNodeLabel: createProgramNodeLabel,
    factory: createProgramNode,
    generateCodeBeforeChildren: generateScriptCodeBefore,
    generateCodeAfterChildren: generateScriptCodeAfter,
    generateCodePreamble: generatePreambleScriptCode,
    validator: validate,
    allowsChild: allowChildInsert,
    allowedInContext: allowedInsert,
    upgradeNode: nodeUpgrade
};

registerProgramBehavior(behaviors);
