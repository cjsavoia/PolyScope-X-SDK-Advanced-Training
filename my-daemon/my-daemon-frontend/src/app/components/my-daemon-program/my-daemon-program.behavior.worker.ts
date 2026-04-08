/// <reference lib="webworker" />
import {
    InsertionContext,
    OptionalPromise,
    ProgramBehaviorAPI,
    ProgramBehaviors,
    ProgramNode,
    registerProgramBehavior,
    ScriptBuilder,
    TranslatedProgramLabelPart,
    ValidationContext,
    ValidationResponse
} from '@universal-robots/contribution-api';
import { MyDaemonProgramNode } from './my-daemon-program.node';
import { MyDaemonApplicationNode } from '../my-daemon-application/my-daemon-application.node';
import { VENDOR_ID, URCAP_ID } from '../../../generated/contribution-constants';

const createProgramNodeLabel = (node: MyDaemonProgramNode): OptionalPromise<TranslatedProgramLabelPart[]> => {
    const popupTypePart: TranslatedProgramLabelPart = {
        type: 'primary',
        translationKey: 'program.tree.nodes.node-title',
        interpolateParams: {
            titleInfo: node.parameters.popupType,
        },
    };
    const blockingPart: TranslatedProgramLabelPart = {
        type: 'secondary',
        translationKey: node.parameters.blocking
            ? 'program.tree.nodes.blocking'
            : 'program.tree.nodes.non-blocking',
    };
    return [popupTypePart, blockingPart];
};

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

const validate = async (node: MyDaemonProgramNode, validationContext: ValidationContext): Promise<ValidationResponse> => {
    const api = new ProgramBehaviorAPI(self);
    const applicationNode = await api.applicationService.getApplicationNode(
        `${VENDOR_ID}-${URCAP_ID}-my-daemon-application`
    ) as MyDaemonApplicationNode;
    return applicationNode.text ? { isValid: true } : { isValid: false };
};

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
