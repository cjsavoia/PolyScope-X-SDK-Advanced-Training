/// <reference lib="webworker" />
import {
    ApplicationBehaviors,
    ApplicationNode, OptionalPromise,
    registerApplicationBehavior,
    ScriptBuilder
} from '@universal-robots/contribution-api';
import { MyDaemonApplicationNode } from './my-daemon-application.node';
import { VENDOR_ID, URCAP_ID } from '../../../generated/contribution-constants';

const createApplicationNode = (): OptionalPromise<MyDaemonApplicationNode> => ({
    type: 'urcaps-r-us-my-daemon-my-daemon-application',
    version: '1.0.0'
});

const generatePreambleScriptCode = async (node: MyDaemonApplicationNode): Promise<ScriptBuilder> => {
    const builder = new ScriptBuilder();
    const url = `servicegateway/${VENDOR_ID}/${URCAP_ID}/my-daemon-backend/xmlrpc`;
    builder.assign('my_daemon', `rpc_factory("xmlrpc", "${location.protocol}//${url}/")`);
    builder.addStatements(`my_daemon.set_text("${node.text}")`);
    return builder;
};

const upgradeApplicationNode
  = (loadedNode: ApplicationNode, defaultNode: MyDaemonApplicationNode): MyDaemonApplicationNode =>
      defaultNode;

const downgradeApplicationNode
  = (loadedNode: ApplicationNode, defaultNode: MyDaemonApplicationNode): MyDaemonApplicationNode =>
      defaultNode;

const behaviors: ApplicationBehaviors = {
    factory: createApplicationNode,
    generatePreamble: generatePreambleScriptCode,
    upgradeNode: upgradeApplicationNode,
    downgradeNode: downgradeApplicationNode
};

registerApplicationBehavior(behaviors);
