import { ProgramNode } from '@universal-robots/contribution-api';

export interface MyDaemonProgramNode extends ProgramNode {
    type: string;
    parameters: {
        text?: string;
        popupType: string;
        blocking: boolean;
        [key: string]: unknown;
    };
    lockChildren?: boolean;
    allowsChildren?: boolean;
}
